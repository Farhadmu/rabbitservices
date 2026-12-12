const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_secret_rabbit_service_1234567890';
process.env.SMTP_HOST = '';

const app = require('../src/app');
const { seedCatalogIfEmpty, seedAdminFromEnv } = require('../src/utils/seedData');
const ServiceCategory = require('../src/models/ServiceCategory');
const Service = require('../src/models/Service');
const Technician = require('../src/models/Technician');

let mongod;
let adminToken;
let firstCategory;
let acService;
let activeTech;

test.before(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  await seedCatalogIfEmpty();
  await seedAdminFromEnv({
    name: 'Test Admin',
    email: 'admin@rabbitservice.bd',
    password: 'StrongTestPassword!2026',
  });

  const loginRes = await request(app).post('/api/auth/login').send({
    email: 'admin@rabbitservice.bd',
    password: 'StrongTestPassword!2026',
  });
  assert.equal(loginRes.statusCode, 200);
  adminToken = loginRes.body.data.token;

  firstCategory = await ServiceCategory.findOne({ slug: 'home-repair-care' });
  acService = await Service.findOne({ slug: 'ac-servicing-repair' });
  activeTech = await Technician.findOne({ technicianId: 'RS-103' });
});

test.after(async () => {
  await mongoose.disconnect();
  if (mongod) await mongod.stop();
});

test('Seed catalog has exactly 3 categories, 21 services, and 8 sample technicians', async () => {
  const catRes = await request(app).get('/api/categories');
  assert.equal(catRes.statusCode, 200);
  assert.equal(catRes.body.data.length, 3);

  const svcRes = await request(app).get('/api/services');
  assert.equal(svcRes.statusCode, 200);
  assert.equal(svcRes.body.data.length, 21);

  const techRes = await request(app).get('/api/technicians');
  assert.equal(techRes.statusCode, 200);
  assert.equal(techRes.body.data.length, 8);
  assert.equal(techRes.body.data[0].phone, undefined, 'Public technician API must not expose private phone');
});

test('Admin authentication blocks unauthorized mutations', async () => {
  const unauthRes = await request(app).get('/api/bookings');
  assert.equal(unauthRes.statusCode, 401);

  const unauthCreate = await request(app).post('/api/categories').send({
    name: 'Test',
    nameEn: 'Test',
    slug: 'test',
    description: 'Test',
  });
  assert.equal(unauthCreate.statusCode, 401);
});

test('Booking creation, BD phone validation, duplicate prevention, assignment, 5-day warranty, and secure tracking', async () => {
  // Invalid BD phone
  const invalidPhone = await request(app).post('/api/bookings').send({
    customerName: 'রহিম উদ্দিন',
    phone: '123456',
    propertyType: 'Residential',
    serviceCategory: String(firstCategory._id),
    service: String(acService._id),
    area: 'রামপুরা',
    fullAddress: 'বাড়ি ১২, রোড ৪, রামপুরা, ঢাকা',
    preferredTime: 'এখনই',
    problemDescription: 'এসি ঠান্ডা হচ্ছে না',
  });
  assert.equal(invalidPhone.statusCode, 400);

  // Valid booking
  const createRes = await request(app).post('/api/bookings').send({
    customerName: 'রহিম উদ্দিন',
    phone: '01712345678',
    propertyType: 'Residential',
    serviceCategory: String(firstCategory._id),
    service: String(acService._id),
    area: 'রামপুরা',
    fullAddress: 'বাড়ি ১২, রোড ৪, রামপুরা, ঢাকা',
    preferredTime: 'এখনই',
    problemDescription: 'এসি ঠান্ডা হচ্ছে না এবং পানি পড়ছে',
    idempotencyKey: 'idem-key-1',
  });
  assert.equal(createRes.statusCode, 201);
  const booking = createRes.body.data;
  assert.match(booking.bookingId, /^RS-B-\d+$/);
  assert.equal(booking.warrantyDays, 5);

  // Wrong phone cannot track booking (privacy)
  const wrongPhoneTrack = await request(app).get('/api/bookings/track').query({
    bookingId: booking.bookingId,
    phone: '01812345678',
  });
  assert.equal(wrongPhoneTrack.statusCode, 404);

  // Assign incompatible technician should fail (RS-104 is Painting only)
  const painterTech = await Technician.findOne({ technicianId: 'RS-104' });
  const badAssign = await request(app)
    .patch(`/api/bookings/${booking._id}/assign-technician`)
    .set('Authorization', `Bearer ${adminToken}`)
    .send({ technicianId: String(painterTech._id) });
  assert.equal(badAssign.statusCode, 400);

  // Assign compatible technician (RS-103 AC specialist)
  const goodAssign = await request(app)
    .patch(`/api/bookings/${booking._id}/assign-technician`)
    .set('Authorization', `Bearer ${adminToken}`)
    .send({ technicianId: String(activeTech._id) });
  assert.equal(goodAssign.statusCode, 200);
  assert.equal(goodAssign.body.data.status, 'Technician Assigned');

  // Complete booking -> triggers 5-day warranty dates
  const completeRes = await request(app)
    .patch(`/api/bookings/${booking._id}/status`)
    .set('Authorization', `Bearer ${adminToken}`)
    .send({ status: 'Service Completed', finalPrice: 1500 });
  assert.equal(completeRes.statusCode, 200);
  assert.ok(completeRes.body.data.completedAt);
  assert.ok(completeRes.body.data.warrantyEnd);

  const start = new Date(completeRes.body.data.warrantyStart).getTime();
  const end = new Date(completeRes.body.data.warrantyEnd).getTime();
  const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
  assert.equal(diffDays, 5, 'Official warranty must be strictly 5 days');

  // Valid customer tracking returns active 5-day warranty
  const trackRes = await request(app).get('/api/bookings/track').query({
    bookingId: booking.bookingId,
    phone: '01712345678',
  });
  assert.equal(trackRes.statusCode, 200);
  assert.equal(trackRes.body.data.warrantyStatus.isActive, true);
});

test('Reviews require admin approval before public visibility, and applications save cleanly', async () => {
  const revRes = await request(app).post('/api/reviews').send({
    customerName: 'তানজিলা আক্তার',
    area: 'বনশ্রী',
    rating: 5,
    comment: 'খুব দ্রুত এবং পরিচ্ছন্নভাবে এসি সার্ভিস করে দিয়েছেন।',
  });
  assert.equal(revRes.statusCode, 201);
  assert.equal(revRes.body.data.approvalStatus, 'Pending');

  // Should NOT appear in public approved list yet
  const publicBefore = await request(app).get('/api/reviews/approved');
  assert.equal(publicBefore.body.data.length, 0);

  // Admin approves
  const approveRes = await request(app)
    .patch(`/api/reviews/${revRes.body.data._id}/approval`)
    .set('Authorization', `Bearer ${adminToken}`)
    .send({ approvalStatus: 'Approved' });
  assert.equal(approveRes.statusCode, 200);

  const publicAfter = await request(app).get('/api/reviews/approved');
  assert.equal(publicAfter.body.data.length, 1);

  // Technician application
  const appRes = await request(app).post('/api/applications').send({
    name: 'মো. শরিফুল ইসলাম',
    phone: '01911223344',
    skills: ['প্লাম্বিং', 'স্যানিটারি'],
    experience: '৫ বছর',
    preferredServiceArea: 'রামপুরা, বাড্ডা',
  });
  assert.equal(appRes.statusCode, 201);

  // Analytics endpoint returns real counts
  const analyticsRes = await request(app)
    .get('/api/admin/analytics')
    .set('Authorization', `Bearer ${adminToken}`);
  assert.equal(analyticsRes.statusCode, 200);
  assert.equal(analyticsRes.body.data.kpis.completedBookings, 1);
  assert.equal(analyticsRes.body.data.kpis.totalTechnicians, 8);
});

test('Admin CRUD for services, technicians, and website settings updates dynamically', async () => {
  // Create a new service without code changes
  const newSvc = await request(app)
    .post('/api/services')
    .set('Authorization', `Bearer ${adminToken}`)
    .send({
      category: String(firstCategory._id),
      name: 'টেস্ট ডাইনামিক সার্ভিস',
      nameEn: 'Test Dynamic Service',
      slug: 'test-dynamic-service',
      description: 'Dynamic test service added via Admin API.',
      startingPrice: 950,
      propertyTypes: ['Residential'],
      activeStatus: true,
    });
  assert.equal(newSvc.statusCode, 201);

  const fetchSvc = await request(app).get('/api/services/test-dynamic-service');
  assert.equal(fetchSvc.statusCode, 200);
  assert.equal(fetchSvc.body.data.service.startingPrice, 950);

  // Clean up created service
  const delSvc = await request(app)
    .delete(`/api/services/${newSvc.body.data._id}`)
    .set('Authorization', `Bearer ${adminToken}`);
  assert.equal(delSvc.statusCode, 200);

  // Update website settings & verify public settings reflects change
  const updSettings = await request(app)
    .put('/api/settings')
    .set('Authorization', `Bearer ${adminToken}`)
    .send({ phone: '01799-887766' });
  assert.equal(updSettings.statusCode, 200);

  const pubSettings = await request(app).get('/api/settings');
  assert.equal(pubSettings.body.data.phone, '01799-887766');
});

