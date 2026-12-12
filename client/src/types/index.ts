export type PropertyType = 'Residential' | 'Commercial' | 'New Construction';

export interface ServicePreview {
  _id: string;
  name: string;
  nameEn: string;
  slug: string;
  startingPrice: number;
  isDemoPrice: boolean;
  propertyTypes: PropertyType[];
  icon: string;
}

export interface ServiceCategory {
  _id: string;
  name: string;
  nameEn: string;
  slug: string;
  categoryNumber: string;
  description: string;
  descriptionBn?: string;
  icon: string;
  displayOrder: number;
  propertyTypes: PropertyType[];
  activeStatus: boolean;
  services?: ServicePreview[];
}

export interface ServiceTask {
  title: string;
  titleBn?: string;
  description?: string;
}

export interface PricingItem {
  name: string;
  nameBn?: string;
  priceAmount: number;
  priceLabel?: string;
  unit?: string;
  isDemoPrice: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  _id: string;
  category: ServiceCategory | string;
  name: string;
  nameEn: string;
  slug: string;
  description: string;
  descriptionBn?: string;
  tasks: ServiceTask[];
  pricingItems: PricingItem[];
  startingPrice: number;
  isDemoPrice: boolean;
  estimatedDuration: string;
  propertyTypes: PropertyType[];
  benefits: string[];
  faqs: FaqItem[];
  relatedServices: ServiceItem[];
  icon: string;
  illustrationType: string;
  skillTags: string[];
  featured: boolean;
  isDraftContent: boolean;
  displayOrder: number;
  activeStatus: boolean;
}

export interface Technician {
  _id: string;
  name: string;
  technicianId: string;
  phone?: string;
  skills: string[];
  serviceCategories: ServiceCategory[] | string[];
  experience: string;
  experienceYears: number;
  serviceAreas: string[];
  joiningDate: string;
  availabilityStatus: 'Active' | 'Busy' | 'On Leave';
  verificationStatus: 'Demo Profile' | 'Pending Verification' | 'Office Verified';
  verificationNote?: string;
  isSampleProfile: boolean;
  profileImage?: string;
  completedJobs: number;
  bio?: string;
}

export type BookingStatus =
  | 'Booking Received'
  | 'Technician Assigned'
  | 'Technician on the Way'
  | 'Service Completed'
  | 'Cancelled';

export interface WarrantyStatus {
  isActive: boolean;
  label: string;
  daysRemaining: number;
}

export interface Booking {
  _id: string;
  bookingId: string;
  customerName: string;
  phone: string;
  propertyType: PropertyType;
  serviceCategory: ServiceCategory;
  service: ServiceItem;
  technician?: Technician | null;
  area: string;
  fullAddress: string;
  preferredTime: 'এখনই' | 'আজ পরে' | 'আগামীকাল';
  problemDescription: string;
  uploadedImages: string[];
  estimatedPrice: number;
  finalPrice?: number | null;
  status: BookingStatus;
  statusHistory: { status: BookingStatus; changedAt: string; note?: string }[];
  adminNotes?: string;
  completedAt?: string | null;
  warrantyStart?: string | null;
  warrantyEnd?: string | null;
  warrantyDays: number;
  warrantyStatus?: WarrantyStatus;
  createdAt: string;
  updatedAt: string;
}

export interface TechnicianApplication {
  _id: string;
  name: string;
  phone: string;
  skills: string[];
  experience: string;
  preferredServiceArea: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  adminNotes?: string;
  createdAt: string;
}

export interface Review {
  _id: string;
  customerName: string;
  area: string;
  service?: ServiceItem | null;
  serviceName?: string;
  bookingId?: string;
  rating: number;
  comment: string;
  approvalStatus: 'Pending' | 'Approved' | 'Rejected';
  createdAt: string;
}

export interface ServiceAreaItem {
  name: string;
  slug: string;
  coords: { x: number; y: number };
  active: boolean;
}

export interface WebsiteSettings {
  _id?: string;
  companyName: string;
  taglineBn: string;
  taglineEn: string;
  announcementText: string;
  logoUrl?: string;
  phone: string;
  whatsapp: string;
  email: string;
  officeAddress: string;
  socialLinks: {
    facebook: string;
    instagram: string;
  };
  businessHours: string;
  serviceAreas: ServiceAreaItem[];
  warrantySettings: {
    durationDays: number;
    title: string;
    titleBn: string;
    summary: string;
    terms: string[];
  };
}

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'admin' | 'operator';
  lastLoginAt?: string;
}

export interface AnalyticsData {
  kpis: {
    newBookings: number;
    ongoingBookings: number;
    completedBookings: number;
    totalTechnicians: number;
    pendingApplications: number;
    pendingReviews: number;
  };
  last7Days: { date: string; label: string; bookings: number }[];
  categoryDemand: { _id: string; name: string; nameEn: string; count: number }[];
  serviceDemand: { _id: string; name: string; count: number }[];
  recentBookings: Booking[];
  recentLogs: {
    _id: string;
    adminEmail: string;
    action: string;
    targetCollection: string;
    targetId: string;
    createdAt: string;
  }[];
}
