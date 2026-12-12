import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Phone,
  ArrowRight,
  Search,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Home,
  Building2,
  HardHat,
  ChevronDown,
  ChevronUp,
  MapPin,
  MessageCircle,
  Star,
  Sparkles,
  Zap,
  Flame,
  Lock,
  Layers,
  Droplets,
  Paintbrush,
  Sofa,
  Wind,
  Users,
} from 'lucide-react';
import { useSiteData } from '../context/SettingsContext';
import { usePreferences } from '../context/PreferencesContext';
import { api } from '../services/api';
import type { PropertyType, Review, Technician } from '../types';
import {
  AboutHouseIllustration,
  DhakaMapSvg,
} from '../components/common/Illustrations';
import { PageMeta, ReviewModal, ServiceIcon, WarrantyModal } from '../components/common/UiStates';

const QUICK_ICONS = [
  { labelBn: 'এসি ও ফ্রিজ', labelEn: 'AC & Fridge Service', slug: 'ac-servicing-repair', icon: Wind },
  { labelBn: 'ইলেকট্রিক্যাল', labelEn: 'Electrical Service', slug: 'electrical-servicing', icon: Zap },
  { labelBn: 'গ্যাস স্টোভ', labelEn: 'Gas Line & Stove', slug: 'gas-stove-servicing', icon: Flame },
  { labelBn: 'লক সার্ভিস', labelEn: 'Lock Service', slug: 'door-lock-repair-replacement-unlocking', icon: Lock },
  { labelBn: 'গ্লাস ওয়ার্ক', labelEn: 'Glass Work', slug: 'glass-installation-repair', icon: Layers },
  { labelBn: 'প্লাম্বিং', labelEn: 'Plumbing', slug: 'plumbing-water-line-repair', icon: Droplets },
  { labelBn: 'ওয়াল পেইন্টিং', labelEn: 'Wall Painting', slug: 'interior-exterior-wall-painting', icon: Paintbrush },
  { labelBn: 'ইনটেরিয়র', labelEn: 'Interior Decoration', slug: 'interior-decoration-renovation', icon: Sofa },
  { labelBn: 'কনস্ট্রাকশন', labelEn: 'Construction Support', slug: 'other-construction-technical-services', icon: HardHat },
];

export const HomePage: React.FC = () => {
  const { settings, categories, services } = useSiteData();
  const { t } = usePreferences();
  const navigate = useNavigate();

  // Quick booking bar state
  const [qbProperty, setQbProperty] = useState<PropertyType>('Residential');
  const [qbCategory, setQbCategory] = useState('');
  const [qbService, setQbService] = useState('');
  const [qbArea, setQbArea] = useState('');

  // Property type filter
  const [selectedPropFilter, setSelectedPropFilter] = useState<PropertyType>('Residential');

  // Price estimator
  const [estServiceId, setEstServiceId] = useState('');
  const [estTaskIdx, setEstTaskIdx] = useState(0);

  // Team & Reviews
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  // Coverage area
  const activeAreas = useMemo(
    () => settings.serviceAreas.filter((a) => a.active),
    [settings.serviceAreas]
  );
  const [selectedAreaSlug, setSelectedAreaSlug] = useState(activeAreas[0]?.slug || 'rampura');

  // Modals & FAQ
  const [warrantyOpen, setWarrantyOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  useEffect(() => {
    if (services.length > 0 && !estServiceId) {
      setEstServiceId(services[0]._id);
    }
  }, [services, estServiceId]);

  useEffect(() => {
    if (activeAreas.length > 0 && !activeAreas.some((a) => a.slug === selectedAreaSlug)) {
      setSelectedAreaSlug(activeAreas[0].slug);
    }
  }, [activeAreas, selectedAreaSlug]);

  useEffect(() => {
    api
      .get('/technicians')
      .then((res) => setTechnicians((res.data?.data || []).slice(0, 4)))
      .catch(() => {});
    api
      .get('/reviews/approved')
      .then((res) => setReviews(res.data?.data || []))
      .catch(() => {});
  }, []);

  const qbFilteredServices = useMemo(() => {
    return services.filter((s) => {
      const catId = typeof s.category === 'string' ? s.category : s.category._id;
      const matchesCat = !qbCategory || catId === qbCategory;
      const matchesProp = !qbProperty || s.propertyTypes.includes(qbProperty);
      return matchesCat && matchesProp;
    });
  }, [services, qbCategory, qbProperty]);

  const featuredServices = useMemo(() => {
    const byProp = services.filter((s) => s.propertyTypes.includes(selectedPropFilter));
    const featured = byProp.filter((s) => s.featured);
    return (featured.length >= 3 ? featured : byProp).slice(0, 6);
  }, [services, selectedPropFilter]);

  const estService = useMemo(
    () => services.find((s) => s._id === estServiceId) || services[0],
    [services, estServiceId]
  );
  const estPriceItem = estService?.pricingItems?.[estTaskIdx] || estService?.pricingItems?.[0];
  const selectedAreaObj = activeAreas.find((a) => a.slug === selectedAreaSlug) || activeAreas[0];

  const cleanPhone = (settings.phone || '01712345678').replace(/[^\d+]/g, '');
  const whatsappNum = (settings.whatsapp || '8801712345678').replace(/[^\d]/g, '');

  const handleQuickBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (qbProperty) params.set('propertyType', qbProperty);
    if (qbCategory) params.set('category', qbCategory);
    if (qbService) params.set('service', qbService);
    if (qbArea) params.set('area', qbArea);
    navigate(`/contact?${params.toString()}`);
  };

  const faqs = [
    {
      q: t(
        'র‍্যাবিট সার্ভিসের (Rabbit Service) মাধ্যমে কী কী সেবা পাওয়া যায়?',
        'What services does Rabbit Service provide?'
      ),
      a: t(
        'আমরা আবাসিক, কমার্শিয়াল ও নতুন নির্মিত প্রপার্টির মেরামত (এসি, ফ্রিজ, ইলেকট্রিক্যাল, গ্যাস স্টোভ, লক, গ্লাস, প্লাম্বিং, স্যানিটারি, ওয়াটার পিউরিফায়ার), মেইনটেন্যান্স (ক্লিনিং, রিলোকেশন, পেইন্টিং, ইনটেরিয়র) এবং নতুন কনস্ট্রাকশন ইনস্টলেশন সেবা প্রদান করি।',
        'We provide Home Repair & Care, Property Maintenance & Support (Cleaning, Relocation, Painting, Interior Renovation), and New Construction & Installation solutions across residential, commercial, and newly built properties.'
      ),
    },
    {
      q: t('৫ দিনের ফ্রি সার্ভিস গ্যারান্টি কীভাবে কাজ করে?', 'How does the 5-Day Free Service Guarantee work?'),
      a: t(
        'কাজ সম্পন্ন হওয়ার ৫ দিনের মধ্যে মূল সার্ভিসে রিপোর্ট করা একই সমস্যা পুনরায় দেখা দিলে লেবার চার্জ ছাড়াই ফলো-আপ সার্ভিস দেওয়া হয় (যন্ত্রাংশ ও যাতায়াত খরচ শর্তসাপেক্ষ)।',
        'If the same reported issue recurs within 5 days of service completion, Rabbit Service provides a follow-up visit free of labour charges (replacement parts and transportation excluded).'
      ),
    },
    {
      q: t('বুকিং করার পর কীভাবে কাজের অগ্রগতি দেখব?', 'How can I track my booking status?'),
      a: t(
        'বুকিং সফল হলে RS-B-XXXX ফরম্যাটের ইউনিক বুকিং আইডি পাবেন। "বুকিং ট্র্যাক" পেজে আপনার বুকিং আইডি ও মোবাইল নম্বর দিয়ে সর্বশেষ অবস্থা ও ৫ দিনের গ্যারান্টি মেয়াদ দেখতে পারবেন।',
        'After booking, you receive a unique RS-B-XXXX Booking ID. Visit the Track page and enter both your Booking ID and Mobile Number to see live status and 5-day warranty expiry.'
      ),
    },
    {
      q: t('কাজের দাম কীভাবে নির্ধারণ হয়?', 'How is service pricing determined?'),
      a: t(
        'ওয়েবসাইটে প্রদর্শিত দামগুলো নমুনা (ডেমো) শুরুর রেট। কাজের পরিধি ও প্রয়োজনীয় যন্ত্রাংশ দেখে কাজ শুরুর আগেই টেকনিশিয়ান চূড়ান্ত খরচের ধারণা দেবেন।',
        'Prices shown on the site are sample starting rates managed in the database. Technicians confirm final costs after inspection prior to starting work.'
      ),
    },
  ];

  return (
    <div>
      <PageMeta
        title="Rabbit Service | Complete Home & Property Solutions"
        description="বাসা, অফিস ও নতুন নির্মাণের সকল মেরামত, রক্ষণাবেক্ষণ, ইনস্টলেশন ও প্রপার্টি সলিউশন—সবকিছু এক জায়গায়।"
      />

      {/* ================= HERO SECTION (Edge-to-Edge Full-Bleed Matching Reference) ================= */}
      <section className="relative overflow-hidden border-b border-[#E5E1F2] bg-[#F7F4FF] dark:bg-[#0C0F1E]">
        {/* Desktop Edge-to-Edge Hero */}
        <div className="hidden lg:block relative w-full h-[480px] xl:h-[540px]">
          <img
            src="/hero-banner.jpg"
            alt="Rabbit Service — Home Maintenance & Property Solutions"
            className="w-full h-full object-cover object-[center_72%] select-none pointer-events-none"
          />
          {/* Lightest subtle left readability tint (dark mode keeps strong contrast) */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7F4FF]/55 via-transparent via-40% to-transparent dark:from-[#0C0F1E]/88 dark:via-[#0C0F1E]/45 dark:via-45% dark:to-transparent pointer-events-none" />

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl w-full mx-auto px-6 lg:px-8">
              <div className="max-w-lg space-y-4">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-[#1A1F38]/90 text-[#5B14E8] text-xs sm:text-sm font-bold shadow-sm">
                  {t('দ্রুত সেবা • বিশ্বস্ত টেকনিশিয়ান', 'Fast Service • Trusted Technician')}
                </span>

                <h1 className="font-heading font-extrabold text-[40px] xl:text-[50px] text-[#15182B] leading-[1.08]">
                  {t('আপনার প্রপার্টি,', 'Your Home,')}
                  <span className="block text-[#5B14E8]">{t('আমাদের সম্পূর্ণ দায়িত্ব', 'Our Service')}</span>
                </h1>

                <p className="text-sm xl:text-base text-[#3D4459] dark:text-[#C5CBE3] leading-relaxed font-medium">
                  {t(
                    'বাসা, অফিস ও নতুন নির্মাণের সকল মেরামত, রক্ষণাবেক্ষণ, ইনস্টলেশন ও প্রপার্টি সলিউশন—সবকিছু এক জায়গায়।',
                    'Complete Home & Property Solutions — Fast, reliable repairs, routine maintenance, interior works & new construction installations.'
                  )}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <Link to="/contact" className="btn-primary text-sm sm:text-base px-7">
                    <span>{t('সার্ভিস নিন', 'Get Service')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a href={`tel:${cleanPhone}`} className="btn-outline bg-white/95 text-sm sm:text-base px-6">
                    <Phone className="w-4 h-4 text-[#5B14E8]" />
                    <span>{t('এখনই কল করুন', 'Call Now')}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Hero Layout */}
        <div className="lg:hidden max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-10 space-y-6">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F1EAFF] text-[#5B14E8] text-xs font-bold">
              {t('দ্রুত সেবা • বিশ্বস্ত টেকনিশিয়ান', 'Fast Service • Trusted Technician')}
            </span>
            <h1 className="font-heading font-extrabold text-[34px] sm:text-[42px] text-[#15182B] leading-[1.1]">
              {t('আপনার প্রপার্টি,', 'Your Home,')}
              <span className="block text-[#5B14E8]">{t('আমাদের সম্পূর্ণ দায়িত্ব', 'Our Service')}</span>
            </h1>
            <p className="text-sm sm:text-base text-[#5A627A]">
              {t(
                'বাসা, অফিস ও নতুন নির্মাণের সকল মেরামত, রক্ষণাবেক্ষণ, ইনস্টলেশন ও প্রপার্টি সলিউশন—সবকিছু এক জায়গায়।',
                'Complete Home & Property Solutions — Fast, reliable repairs, maintenance & new construction installations.'
              )}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary text-sm px-6">
                <span>{t('সার্ভিস নিন', 'Get Service')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a href={`tel:${cleanPhone}`} className="btn-outline text-sm px-5">
                <Phone className="w-4 h-4 text-[#5B14E8]" />
                <span>{t('এখনই কল করুন', 'Call Now')}</span>
              </a>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-[#E5E1F2] shadow-md">
            <img
              src="/hero-banner.jpg"
              alt="Rabbit Service — Home Maintenance & Property Solutions"
              className="w-full h-auto block"
            />
          </div>
        </div>
      </section>

      {/* ================= FLOATING 9-ICON QUICK SERVICE STRIP (Below Hero so image is 100% visible) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-20 space-y-4">
        <div className="bg-white rounded-2xl border border-[#E5E1F2] shadow-lg p-3 sm:p-4">
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
            {QUICK_ICONS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="flex flex-col items-center justify-center text-center p-2.5 rounded-xl hover:bg-[#F1EAFF] transition-colors group"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#F7F4FF] text-[#5B14E8] flex items-center justify-center mb-1.5 group-hover:bg-[#5B14E8] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold text-[#15182B] leading-tight">
                    {t(item.labelBn, item.labelEn)}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* ================= DEEP NAVY 3-COLUMN TRUST BAR (Matching Image 2) ================= */}
        <div className="bg-[#0F1448] text-white rounded-2xl px-6 py-5 shadow-md grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/15">
          <div className="flex items-center gap-3.5 md:pr-4">
            <span className="w-11 h-11 rounded-full bg-white/10 text-[#9D7BFF] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </span>
            <div>
              <p className="font-heading font-bold text-base text-white">
                {t('৫ দিনের ফ্রি সার্ভিস গ্যারান্টি', '5 Days Free Service Replacement')}
              </p>
              <p className="text-xs text-gray-300">
                {t('একই সমস্যা পুনরায় হলে ফ্রি লেবার সাপোর্ট', 'If the same problem occurs (terms apply)')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 pt-4 md:pt-0 md:px-6">
            <span className="w-11 h-11 rounded-full bg-white/10 text-[#9D7BFF] flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6" />
            </span>
            <div>
              <p className="font-heading font-bold text-base text-white">
                {t('দ্রুত সাড়া ও সমন্বিত সেবা', 'Quick Response')}
              </p>
              <p className="text-xs text-gray-300">
                {t('বুকিংয়ের পর দ্রুত কনফার্মেশন ও সময়সূচি', 'Prompt confirmation & scheduled arrival')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 pt-4 md:pt-0 md:pl-6">
            <span className="w-11 h-11 rounded-full bg-white/10 text-[#9D7BFF] flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </span>
            <div>
              <p className="font-heading font-bold text-base text-white">
                {t('দক্ষ ও অভিজ্ঞ টেকনিশিয়ান', 'Skilled Technicians')}
              </p>
              <p className="text-xs text-gray-300">
                {t('প্রফেশনাল ও অভিজ্ঞ টেকনিক্যাল টিম', 'Professional & Experienced Team')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT RABBIT SERVICE + 5-DAY GUARANTEE BANNER (Matching Bottom of Image 2) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="rounded-3xl border border-[#E5E1F2] bg-[#F7F4FF] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-bold text-[#5B14E8] uppercase tracking-wider">
              — {t('আমাদের সম্পর্কে', 'About Rabbit Service')}
            </p>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#15182B]">
              {t('সুন্দর জীবনের জন্য নির্ভরযোগ্য সেবা', 'Reliable Service for a Better Life')}
            </h2>
            <p className="text-sm text-[#5A627A] leading-relaxed">
              {t(
                'বাসা, অফিস ও নতুন নির্মিত ভবনের মেরামত, ইনস্টলেশন ও রক্ষণাবেক্ষণের জন্য Rabbit Service আপনার বিশ্বস্ত পার্টনার।',
                'Rabbit Service is your trusted partner for all kinds of home, commercial, and new construction technical services.'
              )}
            </p>
            <Link to="/about" className="btn-primary text-sm inline-flex">
              <span>{t('আরও জানুন', 'Learn More')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-4">
            <AboutHouseIllustration />
          </div>

          <div className="lg:col-span-4 flex flex-col items-center lg:items-end space-y-3">
            <div className="w-full max-w-xs rounded-2xl bg-gradient-to-r from-[#FF8A00] to-[#FF6B00] text-white p-5 shadow-lg flex items-center gap-3.5">
              <span className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-7 h-7 text-white" />
              </span>
              <div>
                <p className="font-heading font-extrabold text-2xl leading-tight">
                  {t('৫ দিন পর্যন্ত', 'Up to 5 Days')}
                </p>
                <p className="text-sm font-bold text-white/95">
                  {t('ফ্রি সার্ভিস গ্যারান্টি', 'Free Service Guarantee')}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setWarrantyOpen(true)}
              className="w-full max-w-xs rounded-full bg-[#0F1448] text-white text-xs font-semibold py-2.5 px-4 text-center hover:bg-[#5B14E8] transition-colors cursor-pointer"
            >
              {t('র‍্যাবিট সার্ভিস: দ্রুত সেবা, বিশ্বস্ত টেকনিশিয়ান · শর্ত দেখুন', 'Rabbit Service: Fast Service, Trusted Tech · View Terms')}
            </button>
          </div>
        </div>
      </section>

      {/* ================= QUICK BOOKING FINDER ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <form
          onSubmit={handleQuickBookingSubmit}
          className="bg-[#0F1448] rounded-2xl p-5 sm:p-6 shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-end">
            <div className="lg:col-span-2 text-white">
              <p className="text-xs text-purple-200 font-medium">{t('দ্রুত বুকিং', 'Quick Booking')}</p>
              <p className="font-heading text-lg font-bold text-white leading-tight">
                {t('কী কাজ দরকার?', 'Find Your Service')}
              </p>
            </div>

            <div className="lg:col-span-2">
              <label className="block text-[11px] text-purple-200 mb-1">{t('প্রপার্টির ধরন', 'Property Type')}</label>
              <select
                value={qbProperty}
                onChange={(e) => {
                  setQbProperty(e.target.value as PropertyType);
                  setQbService('');
                }}
                className="w-full h-11 px-3 rounded-xl bg-white text-sm text-[#15182B] font-medium"
              >
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="New Construction">New Construction</option>
              </select>
            </div>

            <div className="lg:col-span-3">
              <label className="block text-[11px] text-purple-200 mb-1">{t('ক্যাটাগরি', 'Category')}</label>
              <select
                value={qbCategory}
                onChange={(e) => {
                  setQbCategory(e.target.value);
                  setQbService('');
                }}
                className="w-full h-11 px-3 rounded-xl bg-white text-sm text-[#15182B] font-medium"
              >
                <option value="">{t('সব ক্যাটাগরি', 'All Categories')}</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {t(cat.name, cat.nameEn)}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label className="block text-[11px] text-purple-200 mb-1">{t('সার্ভিস', 'Service')}</label>
              <select
                value={qbService}
                onChange={(e) => setQbService(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-white text-sm text-[#15182B] font-medium"
              >
                <option value="">{t('সার্ভিস বেছে নিন', 'Select Service')}</option>
                {qbFilteredServices.map((s) => (
                  <option key={s._id} value={s._id}>
                    {t(s.name, s.nameEn)}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label className="block text-[11px] text-purple-200 mb-1">{t('এলাকা', 'Area')}</label>
              <select
                value={qbArea}
                onChange={(e) => setQbArea(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-white text-sm text-[#15182B] font-medium"
              >
                <option value="">{t('এলাকা বেছে নিন', 'Select Area')}</option>
                {activeAreas.map((a) => (
                  <option key={a.slug} value={a.name}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-1">
              <button type="submit" className="btn-primary w-full px-3 text-sm" title="Find a Service">
                <Search className="w-4 h-4" />
                <span className="lg:hidden">{t('খুঁজুন', 'Find')}</span>
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* ================= PROPERTY TYPE SELECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-sm font-bold text-[#5B14E8] mb-1">{t('প্রপার্টি অনুযায়ী সলিউশন', 'Solutions by Property')}</p>
            <h2 className="font-heading font-bold text-3xl text-[#15182B]">
              {t('আপনার প্রপার্টির ধরন নির্বাচন করুন', 'Select Your Property Type')}
            </h2>
          </div>
          <Link to="/solutions" className="text-sm font-semibold text-[#5B14E8] hover:underline inline-flex items-center gap-1.5">
            <span>{t('সকল প্রপার্টি সলিউশন', 'All Property Solutions')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { id: 'Residential' as PropertyType, bn: 'আবাসিক প্রপার্টি', en: 'Residential', desc: t('বাসা, ফ্ল্যাট ও ডুপ্লেক্সের মেরামত ও মেইনটেন্যান্স।', 'Repairs, maintenance & interior care for homes & apartments.'), icon: Home },
            { id: 'Commercial' as PropertyType, bn: 'কমার্শিয়াল ও অফিস', en: 'Commercial', desc: t('অফিস, শোরুম ও ব্যবসায়িক প্রতিষ্ঠানের টেকনিক্যাল সাপোর্ট।', 'Facility maintenance, relocation & technical support for offices.'), icon: Building2 },
            { id: 'New Construction' as PropertyType, bn: 'নতুন নির্মাণাধীন ভবন', en: 'New Construction', desc: t('নতুন ভবনের পূর্ণাঙ্গ ওয়্যারিং, প্লাম্বিং, এসএস ও ফিনিশিং।', 'Complete wiring, plumbing, SS/Thai aluminium & finishing works.'), icon: HardHat },
          ].map((pt) => {
            const Icon = pt.icon;
            const active = selectedPropFilter === pt.id;
            return (
              <button
                key={pt.id}
                type="button"
                onClick={() => setSelectedPropFilter(pt.id)}
                className={`text-left p-6 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? 'border-[#5B14E8] bg-[#F1EAFF] shadow-md -translate-y-0.5'
                    : 'border-[#E5E1F2] bg-white hover:border-[#5B14E8]/40'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                      active ? 'bg-[#5B14E8] text-white' : 'bg-[#F1EAFF] text-[#5B14E8]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#0F1448] text-white">
                    {pt.en}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-xl text-[#15182B] mb-1">{t(pt.bn, pt.en)}</h3>
                <p className="text-sm text-[#5A627A]">{pt.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* ================= THREE MAIN SERVICE CATEGORIES ================= */}
      <section className="bg-[#F7F4FF] dark:bg-[#1A1F38] border-y border-[#E5E1F2] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-bold text-[#5B14E8] mb-1">{t('আমাদের মূল সার্ভিস ক্যাটাগরি', 'Core Service Categories')}</p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#15182B]">
              {t('তিনটি পূর্ণাঙ্গ সেকশনে সম্পূর্ণ প্রপার্টি সেবা', 'Complete Solutions for Homes & Properties')}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <div key={cat._id} className="rabbit-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-12 h-12 rounded-xl bg-[#F1EAFF] text-[#5B14E8] flex items-center justify-center">
                      <ServiceIcon name={cat.icon} className="w-6 h-6" />
                    </span>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#0F1448] text-white">
                      {cat.categoryNumber}. {cat.nameEn}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-xl text-[#15182B] mb-1">{t(cat.name, cat.nameEn)}</h3>
                  <p className="text-sm text-[#5A627A] mb-4">{t(cat.descriptionBn || cat.description, cat.description)}</p>

                  <ul className="space-y-2 mb-6 border-t border-[#E5E1F2] pt-4">
                    {(cat.services || []).slice(0, 6).map((svc) => (
                      <li key={svc._id}>
                        <Link
                          to={`/services/${svc.slug}`}
                          className="text-sm text-[#15182B] hover:text-[#5B14E8] flex items-center gap-2 transition-colors"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#5B14E8] shrink-0" />
                          <span className="truncate">{t(svc.name, svc.nameEn)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link to={`/services?category=${cat.slug}`} className="btn-outline w-full justify-between text-sm">
                  <span>{t(`সব সার্ভিস দেখুন (${cat.services?.length || 0})`, `View Services (${cat.services?.length || 0})`)}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURED SERVICES ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-bold text-[#5B14E8] mb-1">{t('জনপ্রিয় সার্ভিস', 'Featured Services')} ({selectedPropFilter})</p>
            <h2 className="font-heading font-bold text-3xl text-[#15182B]">
              {t('ঘরের সব কাজ, এক ঠিকানায়', 'Everything Your Property Needs')}
            </h2>
          </div>
          <Link to="/services" className="btn-outline text-sm shrink-0">
            <span>{t(`সকল সার্ভিস (${services.length})`, `All Services (${services.length})`)}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredServices.map((svc) => (
            <div key={svc._id} className="rabbit-card p-6 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#F1EAFF] text-[#5B14E8] flex items-center justify-center mb-4">
                  <ServiceIcon name={svc.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-xl text-[#15182B] mb-1.5">{t(svc.name, svc.nameEn)}</h3>
                <p className="text-sm text-[#5A627A] line-clamp-2 mb-5">
                  {t(svc.descriptionBn || svc.description, svc.description)}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E5E1F2] flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#5B14E8]">
                  {t(`শুরু ৳${svc.startingPrice.toLocaleString('bn-BD')} (ডেমো)`, `From ৳${svc.startingPrice} (Demo)`)}
                </span>
                <Link
                  to={`/services/${svc.slug}`}
                  className="text-sm font-bold text-[#5B14E8] hover:underline inline-flex items-center gap-1"
                >
                  <span>{t('বিস্তারিত', 'Details')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= PRICE ESTIMATION WIDGET ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="bg-[#F7F4FF] dark:bg-[#1A1F38] rounded-3xl border border-[#E5E1F2] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-2">
            <p className="text-sm font-bold text-[#5B14E8]">{t('দাম আন্দাজ (ডেমো)', 'Price Estimator (Demo)')}</p>
            <h2 className="font-heading font-bold text-3xl text-[#15182B]">
              {t('কাজের খরচ বুঝে নিন', 'Estimate Your Service Cost')}
            </h2>
            <p className="text-sm text-[#5A627A]">
              {t(
                'সার্ভিস ও কাজের ধরন বেছে নিলেই আনুমানিক শুরুর ডেমো দাম দেখুন।',
                'Select a service and task to view the sample starting price from our database.'
              )}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <select
                value={estService?._id || ''}
                onChange={(e) => {
                  setEstServiceId(e.target.value);
                  setEstTaskIdx(0);
                }}
                className="w-full h-11 px-3.5 rounded-xl border border-[#E5E1F2] bg-white text-sm"
              >
                {services.map((s) => (
                  <option key={s._id} value={s._id}>
                    {t(s.name, s.nameEn)}
                  </option>
                ))}
              </select>

              <select
                value={estTaskIdx}
                onChange={(e) => setEstTaskIdx(Number(e.target.value))}
                className="w-full h-11 px-3.5 rounded-xl border border-[#E5E1F2] bg-white text-sm"
              >
                {(estService?.pricingItems || []).map((item, idx) => (
                  <option key={item.name} value={idx}>
                    {t(item.nameBn || item.name, item.name)}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-[#E5E1F2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#5A627A]">{t('আনুমানিক শুরুর খরচ (ডেমো)', 'Estimated Starting Price (Demo)')}</p>
                <p className="font-heading font-extrabold text-3xl text-[#5B14E8]">
                  ৳{(estPriceItem?.priceAmount ?? estService?.startingPrice ?? 0).toLocaleString('en-US')}+
                </p>
              </div>

              {estService && (
                <Link to={`/contact?service=${estService._id}`} className="btn-primary text-sm shrink-0">
                  {t('এই সার্ভিস বুক করুন', 'Book This Service')}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= EXPERT TEAM PREVIEW ================= */}
      <section className="bg-[#F7F4FF] dark:bg-[#1A1F38] py-14 border-y border-[#E5E1F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-bold text-[#5B14E8] mb-1">{t('বিশেষজ্ঞ টিম (নমুনা প্রোফাইল)', 'Expert Team (Demo Profiles)')}</p>
              <h2 className="font-heading font-bold text-3xl text-[#15182B]">
                {t('যাঁদের হাতে আপনার ঘর', 'Meet Our Technicians')}
              </h2>
            </div>
            <Link to="/team" className="text-sm font-bold text-[#5B14E8] hover:underline inline-flex items-center gap-1">
              <span>{t('পুরো টিম দেখুন', 'View Full Team')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {technicians.map((tech) => {
              const initials = tech.name.split(' ').slice(0, 2).map((p) => p[0]).join('');
              return (
                <div key={tech._id} className="rabbit-card overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="bg-[#0F1448] p-4 flex items-center gap-3 text-white">
                      <div className="w-11 h-11 rounded-full bg-[#5B14E8] text-white font-heading font-bold flex items-center justify-center shrink-0">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] text-purple-200 font-mono">{tech.technicianId}</p>
                        <h3 className="font-heading font-bold text-base text-white truncate">{tech.name}</h3>
                      </div>
                    </div>
                    <div className="p-4 space-y-2.5">
                      <div className="flex flex-wrap gap-1.5">
                        {tech.skills.slice(0, 3).map((sk) => (
                          <span key={sk} className="px-2.5 py-0.5 rounded-full bg-[#F1EAFF] text-[#5B14E8] text-xs font-medium">
                            {sk}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-[#5A627A]">
                        {tech.experience} · {tech.serviceAreas.slice(0, 2).join(', ')}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 grid grid-cols-2 gap-2">
                    <Link to={`/team/${tech.technicianId}`} className="btn-outline text-xs px-2 min-h-[38px]">
                      {t('প্রোফাইল', 'Profile')}
                    </Link>
                    <a href={`tel:${cleanPhone}`} className="btn-teal text-xs px-2 min-h-[38px]">
                      {t('যাচাই কল', 'Verify')}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SERVICE COVERAGE AREAS ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="bg-[#F7F4FF] dark:bg-[#1A1F38] rounded-3xl border border-[#E5E1F2] p-4 sm:p-5">
              <DhakaMapSvg selectedAreaName={selectedAreaObj?.name || 'রামপুরা'} />
              {selectedAreaObj && (
                <div className="mt-4 bg-white rounded-xl px-4 py-3 border border-[#E5E1F2] flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-bold text-sm text-[#15182B]">
                    <MapPin className="w-4 h-4 text-[#5B14E8]" />
                    {selectedAreaObj.name}
                  </span>
                  <span className="text-xs font-medium text-[#5B14E8]">
                    {t('সেবা সচল', 'Service Active')}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-sm font-bold text-[#5B14E8] mb-1">{t('সেবা এলাকা', 'Service Areas')}</p>
              <h2 className="font-heading font-bold text-3xl text-[#15182B]">
                {t('ঢাকার কাছেই আছি', 'Coverage Across Dhaka')}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {activeAreas.map((area) => {
                const active = area.slug === selectedAreaSlug;
                return (
                  <button
                    key={area.slug}
                    type="button"
                    onClick={() => setSelectedAreaSlug(area.slug)}
                    className={`min-h-[42px] px-4 rounded-full border text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#5B14E8] text-white border-[#5B14E8]'
                        : 'bg-white text-[#15182B] border-[#E5E1F2] hover:border-[#5B14E8]'
                    }`}
                  >
                    {area.name}
                  </button>
                );
              })}
            </div>

            {selectedAreaObj && (
              <Link to={`/contact?area=${encodeURIComponent(selectedAreaObj.name)}`} className="btn-primary text-sm">
                <span>{t(`${selectedAreaObj.name} এলাকায় বুক করুন`, `Book in ${selectedAreaObj.name}`)}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ================= CUSTOMER FEEDBACK ================= */}
      <section className="bg-[#F7F4FF] dark:bg-[#1A1F38] py-12 border-y border-[#E5E1F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-sm font-bold text-[#5B14E8] mb-1">{t('গ্রাহকের কথা', 'Customer Feedback')}</p>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#15182B]">
                {reviews.length > 0
                  ? t('আমাদের যাচাইকৃত গ্রাহকদের মতামত', 'Verified Customer Reviews')
                  : t('আসল গ্রাহকদের মতামত শীঘ্রই যুক্ত হবে', 'Authentic Customer Reviews Coming Soon')}
              </h2>
              <p className="text-sm text-[#5A627A] mt-1">
                {t(
                  'আমরা কোনো ভুয়া রিভিউ প্রকাশ করি না। সেবা নিয়ে থাকলে আপনার সত্য অভিজ্ঞতা জানান।',
                  'We never publish fake reviews. Share your honest experience after using our service.'
                )}
              </p>
            </div>
            <button type="button" onClick={() => setReviewOpen(true)} className="btn-teal shrink-0">
              {t('আপনার মতামত দিন', 'Submit Feedback')}
            </button>
          </div>

          {reviews.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
              {reviews.slice(0, 6).map((rev) => (
                <div key={rev._id} className="bg-white rounded-2xl p-5 border border-[#E5E1F2]">
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className={`w-4 h-4 ${idx < rev.rating ? 'fill-[#FF7A00] text-[#FF7A00]' : 'text-gray-300'}`} />
                    ))}
                  </div>
                  <p className="text-sm text-[#15182B] mb-3">“{rev.comment}”</p>
                  <div className="text-xs text-[#5A627A] flex justify-between pt-2 border-t border-[#E5E1F2]">
                    <strong className="text-[#15182B]">{rev.customerName}</strong>
                    <span>{rev.area}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-sm font-bold text-[#5B14E8] mb-1">{t('সাধারণ জিজ্ঞাসা', 'FAQ')}</p>
            <h2 className="font-heading font-bold text-3xl text-[#15182B]">
              {t('আপনার প্রশ্নের উত্তর', 'Frequently Asked Questions')}
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E5E1F2] border-y border-[#E5E1F2]">
            {faqs.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left font-heading font-bold text-lg text-[#15182B] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-[#5B14E8]" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                  {isOpen && <p className="text-sm text-[#5A627A] mt-2 leading-relaxed">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA BANNER ================= */}
      <section className="bg-gradient-to-r from-[#5B14E8] to-[#0F1448] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-purple-200 mb-1">
              One Call. Complete Property Solutions.
            </p>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
              {t('সমস্যা যত ছোটই হোক, এখনই বুক করুন', 'Quick Call. Quick Solution.')}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link to="/contact" className="btn-outline bg-white text-[#15182B] border-white">
              {t('সার্ভিস বুক করুন', 'Book Service')}
            </Link>
            <a href={`tel:${cleanPhone}`} className="btn-teal border border-white/20">
              <Phone className="w-4 h-4" />
              <span>{t('কল করুন', 'Call Now')}</span>
            </a>
            <a href={`https://wa.me/${whatsappNum}`} target="_blank" rel="noreferrer" className="btn-teal bg-[#11603A]">
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <WarrantyModal open={warrantyOpen} onClose={() => setWarrantyOpen(false)} />
      <ReviewModal open={reviewOpen} onClose={() => setReviewOpen(false)} />
    </div>
  );
};
