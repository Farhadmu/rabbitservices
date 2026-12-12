const connectDB = require('../config/db');
const { seedCatalogIfEmpty, seedAdminFromEnv } = require('./seedData');
require('../config/env');

async function runSeed() {
  try {
    await connectDB();
    console.log('Connected to MongoDB.');

    const resetCatalog = process.argv.includes('--reset');
    await seedCatalogIfEmpty({ resetCatalog });
    console.log('Service categories, services, technicians, and website settings verified/seeded.');

    const adminEmail = process.env.SEED_ADMIN_EMAIL;
    const adminPassword = process.env.SEED_ADMIN_PASSWORD;
    const adminName = process.env.SEED_ADMIN_NAME || 'Rabbit Service Admin';

    if (adminEmail && adminPassword) {
      const { created } = await seedAdminFromEnv({
        name: adminName,
        email: adminEmail,
        password: adminPassword,
        role: 'super_admin',
      });
      console.log(created ? `Admin account created for ${adminEmail}` : `Admin account already exists for ${adminEmail}`);
    } else {
      console.warn('SEED_ADMIN_EMAIL or SEED_ADMIN_PASSWORD not set in environment; skipped admin creation.');
    }

    const operatorEmail = process.env.SEED_OPERATOR_EMAIL;
    const operatorPassword = process.env.SEED_OPERATOR_PASSWORD;
    if (operatorEmail && operatorPassword) {
      const { created } = await seedAdminFromEnv({
        name: process.env.SEED_OPERATOR_NAME || 'Rabbit Service Operator',
        email: operatorEmail,
        password: operatorPassword,
        role: 'operator',
      });
      console.log(
        created ? `Operator account created for ${operatorEmail}` : `Operator account already exists for ${operatorEmail}`
      );
    }

    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

runSeed();
