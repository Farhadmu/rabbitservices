import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Phone,
  ArrowRight,
  Search,
  ShieldCheck,
  Clock,
  Award,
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
  Wrench,
} from 'lucide-react';
import { useSiteData } from '../context/SettingsContext';
import { api } from '../services/api';
import type { PropertyType, Review, Technician } from '../types';
import { HeroPropertyIllustration, DhakaMapSvg } from '../components/common/Illustrations';
import { PageMeta, ReviewModal, ServiceIcon, WarrantyModal } from '../components/common/UiStates';

const PROPERTY_TYPES: {
  id: PropertyType;
  titleBn: string;
  titleEn: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'Residential',
    titleBn: 'আবাসিক প্রপার্টি',
    titleEn: 'Residential',
    desc: 'বাসা, ফ্ল্যাট ও ডুপ্লেক্সের এসি, ফ্রিজ, ইলেকট্রিক্যাল, প্লাম্বিং, পেইন্টিং ও ক্লিনিং সেবা।',
    icon: Home,
  },
  {
    id: 'Commercial',
    titleBn: 'কমার্শিয়াল ও অফিস',
    titleEn: 'Commercial',
    desc: 'অফিস, শোরুম ও ব্যবসায়িক প্রতিষ্ঠানের রুটিন মেইনটেন্যান্স, টেকনিক্যাল সাপোর্ট ও রিলোকেশন।',
    icon: Building2,
  },
  {
    id: 'New Construction',
    titleBn: 'নতুন নির্মাণাধীন ভবন',
    titleEn: 'New Construction',
    desc: 'নতুন ফ্ল্যাট বা ভবনের পূর্ণাঙ্গ ওয়্যারিং, প্লাম্বিং লাইন, এসএস ও থাই অ্যালুমিনিয়াম ও ফিনিশিং।',
    icon: HardHat,
  },
];

const HOME_FAQS = [
  {
    q: 'র‍্যাবিট সার্ভিসের (Rabbit Service) মাধ্যমে কী কী সেবা পাওয়া যায়?',
    a: 'আমরা বাসা, অফিস ও নতুন নির্মিত প্রপার্টির মেরামত (এসি, ফ্রিজ, ইলেকট্রিক্যাল, প্লাম্বিং, লক, গ্লাস), প্রপার্টি মেইনটেন্যান্স (ক্লিনিং, শিফটিং, পেইন্টিং, রেনোভেশন) এবং নতুন নির্মাণ-সম্পর্কিত কারিগরি ইনস্টলেশন সেবা প্রদান করি।',
  },
  {
    q: 'কাজের দাম কীভাবে নির্ধারণ হয়?',
    a: 'প্রাথমিকভাবে সার্ভিস অনুযায়ী নমুনা শুরুর দাম (Demo Price) ওয়েবসাইটে দেওয়া আছে। কাজের জটিলতা, পরিধি ও প্রয়োজনীয় যন্ত্রাংশ দেখে কাজ শুরুর আগেই টেকনিশিয়ান আপনাকে চূড়ান্ত খরচের ধারণা দেবেন।',
  },
  {
    q: '৫ দিনের ফ্রি সার্ভিস গ্যারান্টি কীভাবে কাজ করে?',
    a: 'কাজ সম্পন্ন হওয়ার ৫ দিনের মধ্যে মূল সার্ভিসে রিপোর্ট করা একই সমস্যা পুনরায় দেখা দিলে লেবার চার্জ ছাড়াই ফলো-আপ সার্ভিস দেওয়া হয়। যন্ত্রাংশ ও যাতায়াত খরচ এবং শর্তাবলী প্রযোজ্য।',
  },
  {
    q: 'বুকিং করার পর কীভাবে কাজের অগ্রগতি দেখব?',
    a: 'বুকিং সফল হলে আপনি RS-B-XXXX ফরম্যাটের একটি ইউনিক বুকিং আইডি পাবেন। "বুকিং ট্র্যাক" পেজে আপনার বুকিং আইডি ও মোবাইল নম্বর দিয়ে সর্বশেষ অবস্থা ও গ্যারান্টি মেয়াদ দেখতে পারবেন।',
  },
  {
    q: 'যন্ত্রাংশের দাম কি সার্ভিস চার্জের ভেতর অন্তর্ভুক্ত?',
    a: 'না, প্রদর্শিত ডেমো সার্ভিস চার্জ সাধারণত টেকনিশিয়ানের লেবার চার্জ বোঝায়। কোনো যন্ত্রাংশ বা উপকরণ পরিবর্তনের প্রয়োজন হলে তা গ্রাহকের সম্মতিতে আলাদাভাবে যুক্ত হয়।',
  },
  {
    q: 'অফিস বা নতুন নির্মিত ভবনের বড় প্রজেক্টের জন্য কি সেবা নেওয়া যাবে?',
    a: 'হ্যাঁ, Rabbit Service আবাসিক, কমার্শিয়াল ও নতুন নির্মিত প্রপার্টি—এই তিন ধরনের প্রপার্টির জন্যই পূর্ণাঙ্গ কারিগরি সলিউশন দিয়ে থাকে।',
  },
];

export const HomePage: React.FC = () => {
  const { settings, categories, services } = useSiteData();
  const navigate = useNavigate();

  // Quick booking bar state
  const [qbProperty, setQbProperty] = useState<PropertyType>('Residential');
  const [qbCategory, setQbCategory] = useState('');
  const [qbService, setQbService] = useState('');
  const [qbArea, setQbArea] = useState('');

  // Interactive property type filter for categories/services
  const [selectedPropFilter, setSelectedPropFilter] = useState<PropertyType>('Residential');

  // Price estimator state
  const [estServiceId, setEstServiceId] = useState('');
  const [estTaskIdx, setEstTaskIdx] = useState(0);

  // Team & Reviews from API
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  // Coverage area interactive selection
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

  return (
    <div>
      <PageMeta
        title="Rabbit Service | Complete Home & Property Solutions"
        description="বাসা, অফিস ও নতুন নির্মাণের সকল মেরামত, রক্ষণাবেক্ষণ, ইনস্টলেশন ও প্রপার্টি সলিউশন—সবকিছু এক জায়গায়।"
      />

      {/* ================= HERO SECTION (Screenshot 1) ================= */}
      <section className="hero-angled-bg border-b border-[#ECE6E0] pt-10 pb-20 lg:pt-14 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE7DC] text-[#FF5A1F] text-xs sm:text-sm font-bold">
              <span>{settings.taglineBn}</span>
              <span className="opacity-50">•</span>
              <span>One Call. Complete Property Solutions.</span>
            </div>

            <h1 className="font-heading font-extrabold text-[36px] sm:text-[44px] lg:text-[50px] text-[#15181E] leading-[1.12]">
              Complete Home &amp; <span className="text-[#FF5A1F]">Property Solutions</span>
            </h1>

            <p className="text-base sm:text-[17px] text-[#5A6470] max-w-xl leading-relaxed">
              বাসা, অফিস ও নতুন নির্মাণের সকল মেরামত, রক্ষণাবেক্ষণ, ইনস্টলেশন ও প্রপার্টি সলিউশন—সবকিছু এক
              জায়গায়। <strong className="text-[#15181E] font-semibold">Your Home, Our Responsibility.</strong>
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link to="/contact" className="btn-primary text-sm sm:text-base px-6">
                <span>BOOK A SERVICE</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a href={`tel:${cleanPhone}`} className="btn-teal text-sm sm:text-base px-6">
                <Phone className="w-4 h-4" />
                <span>CALL NOW</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-[#15181E] font-medium">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0F4C5C]" />
                <span>দক্ষ টেকনিশিয়ান ও ৫ দিনের গ্যারান্টি</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#FF5A1F]" />
                <span>{settings.businessHours}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroPropertyIllustration />
          </div>
        </div>
      </section>

      {/* ================= FLOATING QUICK BOOKING BAR (Screenshot 1) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <form
          onSubmit={handleQuickBookingSubmit}
          className="bg-[#0F4C5C] rounded-2xl p-5 sm:p-6 shadow-xl border border-white/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-end">
            <div className="lg:col-span-2 text-white">
              <p className="text-xs text-[#DFF1F5] font-medium">দ্রুত বুকিং</p>
              <p className="font-heading text-lg font-bold text-white leading-tight">কী কাজ দরকার?</p>
            </div>

            <div className="lg:col-span-2">
              <label className="block text-[11px] text-[#DFF1F5] mb-1">প্রপার্টির ধরন</label>
              <select
                value={qbProperty}
                onChange={(e) => {
                  setQbProperty(e.target.value as PropertyType);
                  setQbService('');
                }}
                aria-label="Property Type"
                className="w-full h-11 px-3 rounded-xl bg-white text-sm text-[#15181E] font-medium"
              >
                <option value="Residential">Residential (বাসা)</option>
                <option value="Commercial">Commercial (অফিস)</option>
                <option value="New Construction">New Construction</option>
              </select>
            </div>

            <div className="lg:col-span-3">
              <label className="block text-[11px] text-[#DFF1F5] mb-1">সার্ভিস ক্যাটাগরি</label>
              <select
                value={qbCategory}
                onChange={(e) => {
                  setQbCategory(e.target.value);
                  setQbService('');
                }}
                aria-label="Service Category"
                className="w-full h-11 px-3 rounded-xl bg-white text-sm text-[#15181E] font-medium"
              >
                <option value="">সব ক্যাটাগরি</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label className="block text-[11px] text-[#DFF1F5] mb-1">সার্ভিস</label>
              <select
                value={qbService}
                onChange={(e) => setQbService(e.target.value)}
                aria-label="Specific Service"
                className="w-full h-11 px-3 rounded-xl bg-white text-sm text-[#15181E] font-medium"
              >
                <option value="">সার্ভিস বেছে নিন</option>
                {qbFilteredServices.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label className="block text-[11px] text-[#DFF1F5] mb-1">এলাকা</label>
              <select
                value={qbArea}
                onChange={(e) => setQbArea(e.target.value)}
                aria-label="Location"
                className="w-full h-11 px-3 rounded-xl bg-white text-sm text-[#15181E] font-medium"
              >
                <option value="">এলাকা বেছে নিন</option>
                {activeAreas.map((a) => (
                  <option key={a.slug} value={a.name}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-1">
              <button type="submit" className="btn-primary w-full px-3 text-sm whitespace-nowrap" title="Find a Service">
                <Search className="w-4 h-4" />
                <span className="lg:hidden">Find a Service</span>
              </button>
            </div>
          </div>
        </form>

        {/* ================= TRUST INDICATORS (Truthful Commitments, Screenshot 1) ================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-8 border-b border-[#ECE6E0]">
          {[
            { icon: Wrench, title: 'Skilled Professionals', sub: 'অভিজ্ঞ ও দক্ষ টেকনিশিয়ান' },
            { icon: Clock, title: 'Prompt Response', sub: 'দ্রুত সাড়া ও সমন্বিত সেবা' },
            { icon: Award, title: 'Quality Workmanship', sub: 'মানসম্মত ও নির্ভরযোগ্য কাজ' },
            { icon: ShieldCheck, title: '5-Day Service Guarantee', sub: '৫ দিনের ফ্রি সার্ভিস গ্যারান্টি' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-3.5 p-3">
                <span className="w-11 h-11 rounded-full bg-[#FFE7DC] text-[#FF5A1F] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-heading font-bold text-sm sm:text-base text-[#15181E] leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#5A6470]">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= PROPERTY TYPE SELECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-bold text-[#FF5A1F] mb-1">প্রপার্টি অনুযায়ী সলিউশন</p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#15181E]">
              আপনার প্রপার্টির ধরন নির্বাচন করুন
            </h2>
          </div>
          <Link to="/solutions" className="text-sm font-semibold text-[#0F4C5C] hover:text-[#FF5A1F] inline-flex items-center gap-1.5">
            <span>সকল প্রপার্টি সলিউশন দেখুন</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROPERTY_TYPES.map((pt) => {
            const Icon = pt.icon;
            const active = selectedPropFilter === pt.id;
            return (
              <button
                key={pt.id}
                type="button"
                onClick={() => setSelectedPropFilter(pt.id)}
                className={`text-left p-6 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? 'border-[#FF5A1F] bg-[#FFF4EC] shadow-md -translate-y-0.5'
                    : 'border-[#ECE6E0] bg-white hover:border-[#FF5A1F]/40'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      active ? 'bg-[#FF5A1F] text-white' : 'bg-[#FFE7DC] text-[#FF5A1F]'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </span>
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      active ? 'bg-[#FF5A1F] text-white' : 'bg-[#DFF1F5] text-[#0F4C5C]'
                    }`}
                  >
                    {pt.titleEn}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-xl text-[#15181E] mb-1.5">{pt.titleBn}</h3>
                <p className="text-sm text-[#5A6470] mb-4">{pt.desc}</p>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#FF5A1F]">
                    {active ? 'সক্রিয় ফিল্টার — নিচে সার্ভিস দেখুন' : 'এই প্রপার্টির সার্ভিস দেখুন'}
                  </span>
                  <Link
                    to={`/services?propertyType=${encodeURIComponent(pt.id)}`}
                    onClick={(e) => e.stopPropagation()}
                    className="text-[#0F4C5C] hover:underline"
                  >
                    সব দেখুন →
                  </Link>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ================= THREE MAIN SERVICE CATEGORIES ================= */}
      <section className="bg-[#FFF4EC]/60 border-y border-[#ECE6E0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-bold text-[#FF5A1F] mb-1">আমাদের মূল সার্ভিস ক্যাটাগরি</p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#15181E] mb-2">
              তিনটি পূর্ণাঙ্গ সেকশনে সম্পূর্ণ প্রপার্টি সেবা
            </h2>
            <p className="text-[#5A6470]">
              বাসার জরুরি মেরামত থেকে শুরু করে কমার্শিয়াল মেইনটেন্যান্স ও নতুন ভবনের পূর্ণাঙ্গ ইনস্টলেশন।
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <div key={cat._id} className="rabbit-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-12 h-12 rounded-xl bg-[#FFE7DC] text-[#FF5A1F] flex items-center justify-center">
                      <ServiceIcon name={cat.icon} className="w-6 h-6" />
                    </span>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#DFF1F5] text-[#0F4C5C]">
                      CATEGORY {cat.categoryNumber}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-xl text-[#15181E] mb-1">{cat.nameEn}</h3>
                  <p className="text-sm font-semibold text-[#FF5A1F] mb-2">{cat.name}</p>
                  <p className="text-sm text-[#5A6470] mb-4">{cat.description}</p>

                  <ul className="space-y-2 mb-6 border-t border-[#ECE6E0] pt-4">
                    {(cat.services || []).slice(0, 5).map((svc) => (
                      <li key={svc._id}>
                        <Link
                          to={`/services/${svc.slug}`}
                          className="text-sm text-[#15181E] hover:text-[#FF5A1F] flex items-center gap-2 transition-colors"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#0F4C5C] shrink-0" />
                          <span className="truncate">{svc.nameEn}</span>
                        </Link>
                      </li>
                    ))}
                    {(cat.services?.length || 0) > 5 && (
                      <li className="text-xs text-[#5A6470] pl-6">
                        + আরও {(cat.services?.length || 0) - 5}টি সার্ভিস...
                      </li>
                    )}
                  </ul>
                </div>

                <Link
                  to={`/services?category=${cat.slug}`}
                  className="btn-outline w-full justify-between text-sm"
                >
                  <span>View Services ({cat.services?.length || 0})</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURED SERVICES GRID (Screenshot 2) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-bold text-[#FF5A1F] mb-1">আমাদের সার্ভিস ({selectedPropFilter})</p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#15181E]">
              ঘরের সব কাজ, এক ঠিকানায়
            </h2>
            <p className="text-[#5A6470] mt-1">
              সার্ভিস বিস্তারিত, সম্ভাব্য কাজের তালিকা এবং অ্যাডমিন-নিয়ন্ত্রিত ডেমো মূল্য দেখুন।
            </p>
          </div>
          <Link to="/services" className="btn-outline text-sm shrink-0">
            <span>সকল সার্ভিস ({services.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredServices.map((svc) => (
            <div key={svc._id} className="rabbit-card p-6 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#FFE7DC] text-[#FF5A1F] flex items-center justify-center mb-4">
                  <ServiceIcon name={svc.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-xl text-[#15181E] mb-1.5">{svc.name}</h3>
                <p className="text-sm text-[#5A6470] line-clamp-2 mb-5">
                  {svc.descriptionBn || svc.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#ECE6E0] flex items-center justify-between gap-2">
                <div>
                  <span className="text-sm font-bold text-[#FF5A1F]">
                    শুরু ৳{svc.startingPrice.toLocaleString('bn-BD')} থেকে
                  </span>
                  {svc.isDemoPrice && (
                    <span className="ml-1.5 text-[11px] px-2 py-0.5 rounded-full bg-[#FFF4EC] text-[#5A6470] border border-[#ECE6E0]">
                      ডেমো
                    </span>
                  )}
                </div>
                <Link
                  to={`/services/${svc.slug}`}
                  className="text-sm font-bold text-[#FF5A1F] hover:text-[#E2470F] inline-flex items-center gap-1"
                >
                  <span>বিস্তারিত দেখুন</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= HOW IT WORKS (4 Steps, Screenshot 3) ================= */}
      <section className="bg-[#FFF4EC] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-sm font-bold text-[#FF5A1F] mb-1">কীভাবে কাজ হয়</p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#15181E]">
              চার ধাপে নিশ্চিন্ত সমাধান
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-6 left-12 right-12 h-[2px] bg-[#FF5A1F]/30" />
            {[
              { num: '০১', en: 'Choose Your Service', bn: 'সার্ভিস বেছে নিন', desc: 'প্রপার্টি ও প্রয়োজনীয় সার্ভিস নির্বাচন করুন।' },
              { num: '০২', en: 'Submit Your Request', bn: 'রিকোয়েস্ট সাবমিট করুন', desc: 'ঠিকানা, সময় ও সমস্যার বিবরণ দিয়ে বুক করুন।' },
              { num: '০৩', en: 'Confirm Your Service', bn: 'সার্ভিস কনফার্ম করুন', desc: 'আমাদের টিম কল করে সময় ও দক্ষ মিস্ত্রি নির্ধারণ করবে।' },
              { num: '০৪', en: 'Get the Work Completed', bn: 'কাজ বুঝে নিন', desc: 'মানসম্মত কাজ শেষে ৫ দিনের ফ্রি সার্ভিস গ্যারান্টি পান।' },
            ].map((step) => (
              <div key={step.num} className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-[#FF5A1F] text-white font-heading font-extrabold text-lg flex items-center justify-center mb-4 shadow-md">
                  {step.num}
                </div>
                <p className="text-xs font-bold text-[#0F4C5C] uppercase tracking-wide mb-0.5">{step.en}</p>
                <h3 className="font-heading font-bold text-xl text-[#15181E] mb-1.5">{step.bn}</h3>
                <p className="text-sm text-[#5A6470]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FIVE-DAY GUARANTEE BANNER (Screenshot 3) ================= */}
      <section className="bg-[#0F4C5C] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5 sm:gap-7">
            <span className="font-heading font-extrabold text-6xl sm:text-7xl text-[#FF5A1F] leading-none">
              ৫
            </span>
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#DFF1F5] mb-1">
                ৫ দিনের ফ্রি সার্ভিস গ্যারান্টি (5-Day Free Service Guarantee)
              </p>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">
                একই সমস্যা হলে আবার ঠিক করব—ফ্রি
              </h2>
              <p className="text-sm text-[#DFF1F5]/90 mt-1 max-w-2xl">
                {settings.warrantySettings.summary}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setWarrantyOpen(true)}
            className="btn-outline bg-white text-[#15181E] border-white hover:bg-[#FFF4EC] shrink-0"
          >
            পূর্ণ শর্ত দেখুন
          </button>
        </div>
      </section>

      {/* ================= WHY CHOOSE RABBIT SERVICE + COMPANY COMMITMENT ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-sm font-bold text-[#FF5A1F]">আমাদের অঙ্গীকার</p>
            <h2 className="font-heading font-bold text-3xl text-[#15181E]">
              কেন Rabbit Service বেছে নেবেন?
            </h2>
            <p className="text-sm text-[#5A6470] leading-relaxed">
              আমরা কেবল ছোট মেরামত নয়—বাসা, অফিস ও নতুন নির্মিত প্রপার্টির সম্পূর্ণ রক্ষণাবেক্ষণ, রেনোভেশন ও
              কারিগরি সলিউশনের একটি নির্ভরযোগ্য প্রতিষ্ঠান।
            </p>
            <div className="p-4 rounded-2xl bg-[#DFF1F5]/60 border border-[#0F4C5C]/15">
              <p className="font-heading font-bold text-[#0F4C5C]">One Call. Complete Property Solutions.</p>
              <p className="text-xs text-[#5A6470] mt-1">Your Home, Our Responsibility.</p>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: 'Comprehensive Solutions', bn: 'সমন্বিত প্রপার্টি সলিউশন', desc: 'মেরামত, মেইনটেন্যান্স, ক্লিনিং ও ইনস্টলেশন সব এক ছাদের নিচে।' },
              { title: 'Skilled Professionals', bn: 'দক্ষ টেকনিশিয়ান', desc: 'প্রতিটি ক্যাটাগরিতে অভিজ্ঞ ও প্রশিক্ষিত টেকনিশিয়ান টিম।' },
              { title: 'Prompt Response', bn: 'দ্রুত যোগাযোগ ও সেবা', desc: 'বুকিং পাওয়ার পর দ্রুত কনফার্মেশন ও সমন্বিত সময়সূচি।' },
              { title: 'Value for Money', bn: 'ন্যায্য ও স্বচ্ছ মূল্য', desc: 'কাজ শুরুর আগে পরিষ্কার ধারণা ও ন্যায্য লেবার চার্জ।' },
              { title: 'Clear Communication', bn: 'স্বচ্ছ যোগাযোগ', desc: 'গ্রাহকের সাথে স্পষ্ট আলোচনা এবং রিয়েল-টাইম বুকিং ট্র্যাকিং।' },
              { title: '5-Day Service Guarantee', bn: '৫ দিনের সার্ভিস গ্যারান্টি', desc: 'কাজ শেষে ৫ দিন পর্যন্ত একই সমস্যার ফ্রি লেবার সাপোর্ট।' },
            ].map((b) => (
              <div key={b.title} className="p-5 rounded-2xl border border-[#ECE6E0] bg-white">
                <Sparkles className="w-5 h-5 text-[#FF5A1F] mb-2.5" />
                <p className="text-[11px] font-bold text-[#0F4C5C] uppercase">{b.title}</p>
                <h3 className="font-heading font-bold text-lg text-[#15181E] mb-1">{b.bn}</h3>
                <p className="text-xs text-[#5A6470] leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRICE ESTIMATION WIDGET (Screenshot 4) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-[#FFF4EC] rounded-3xl border border-[#ECE6E0] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-2">
            <p className="text-sm font-bold text-[#FF5A1F]">দাম আন্দাজ (ডেমো মূল্য তালিকা)</p>
            <h2 className="font-heading font-bold text-3xl text-[#15181E]">কাজের খরচ বুঝে নিন</h2>
            <p className="text-sm text-[#5A6470]">
              সার্ভিস ও কাজের ধরন বেছে নিলেই ডাটাবেসে সংরক্ষিত আনুমানিক শুরুর ডেমো দাম দেখুন।
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#15181E] mb-1.5">সার্ভিস</label>
                <select
                  value={estService?._id || ''}
                  onChange={(e) => {
                    setEstServiceId(e.target.value);
                    setEstTaskIdx(0);
                  }}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#ECE6E0] bg-white text-sm"
                >
                  {services.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#15181E] mb-1.5">কাজ</label>
                <select
                  value={estTaskIdx}
                  onChange={(e) => setEstTaskIdx(Number(e.target.value))}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#ECE6E0] bg-white text-sm"
                >
                  {(estService?.pricingItems || []).length > 0 ? (
                    estService!.pricingItems.map((item, idx) => (
                      <option key={item.name} value={idx}>
                        {item.nameBn || item.name}
                      </option>
                    ))
                  ) : (
                    <option value={0}>সাধারণ পরিদর্শন</option>
                  )}
                </select>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-[#ECE6E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#5A6470]">আনুমানিক শুরুর খরচ (নমুনা ডেমো দাম)</p>
                <p className="font-heading font-extrabold text-3xl text-[#FF5A1F]">
                  ৳{(estPriceItem?.priceAmount ?? estService?.startingPrice ?? 0).toLocaleString('bn-BD')} থেকে
                </p>
                <p className="text-xs text-[#5A6470] mt-0.5">
                  চূড়ান্ত দাম টেকনিশিয়ান কাজ দেখে জানাবেন • অ্যাডমিন থেকে পরিবর্তনযোগ্য
                </p>
              </div>

              {estService && (
                <Link to={`/contact?service=${estService._id}`} className="btn-primary text-sm shrink-0">
                  এই সার্ভিস বুক করুন
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= EXPERT TEAM SECTION (Screenshot 5) ================= */}
      <section className="bg-[#FFF4EC] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-bold text-[#FF5A1F] mb-1">বিশেষজ্ঞ টিম (ডেমো প্রোফাইল)</p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#15181E]">
                যাঁদের হাতে আপনার ঘর
              </h2>
            </div>
            <Link to="/team" className="text-sm font-bold text-[#FF5A1F] hover:underline inline-flex items-center gap-1">
              <span>পুরো টিম দেখুন</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {technicians.map((tech) => {
              const initials = tech.name
                .split(' ')
                .slice(0, 2)
                .map((p) => p[0])
                .join('');
              return (
                <div key={tech._id} className="rabbit-card overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="bg-[#0F4C5C] p-4 flex items-center gap-3.5 text-white">
                      <div className="w-12 h-12 rounded-full bg-[#FF5A1F] text-white font-heading font-bold flex items-center justify-center shrink-0">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#DFF1F5] font-mono">{tech.technicianId}</p>
                        <h3 className="font-heading font-bold text-base text-white truncate">{tech.name}</h3>
                      </div>
                    </div>

                    <div className="p-4 space-y-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E3F6EA] text-[#11603A] text-[11px] font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>নমুনা প্রোফাইল</span>
                      </span>

                      <div className="flex flex-wrap gap-1.5">
                        {tech.skills.slice(0, 3).map((sk) => (
                          <span
                            key={sk}
                            className="px-2.5 py-0.5 rounded-full bg-[#FFE7DC] text-[#FF5A1F] text-xs font-medium"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>

                      <p className="text-xs text-[#5A6470]">
                        {tech.experience} অভিজ্ঞতা · {tech.serviceAreas.slice(0, 2).join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 grid grid-cols-2 gap-2">
                    <Link
                      to={`/team/${tech.technicianId}`}
                      className="btn-outline text-xs px-2 min-h-[38px]"
                    >
                      প্রোফাইল দেখুন
                    </Link>
                    <a
                      href={`tel:${cleanPhone}`}
                      className="btn-teal text-xs px-2 min-h-[38px]"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>যাচাই কল</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SERVICE COVERAGE AREAS (Screenshot 6) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="bg-[#FFF4EC] rounded-3xl border border-[#ECE6E0] p-6 relative">
              <DhakaMapSvg
                areas={activeAreas}
                selectedSlug={selectedAreaSlug}
                onSelect={(a) => setSelectedAreaSlug(a.slug)}
              />
              {selectedAreaObj && (
                <div className="mt-4 bg-white rounded-xl px-4 py-3 border border-[#ECE6E0] shadow-sm flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-bold text-sm text-[#15181E]">
                    <MapPin className="w-4 h-4 text-[#FF5A1F]" />
                    {selectedAreaObj.name}
                  </span>
                  <span className="text-xs font-medium text-[#0F4C5C]">সেবা এলাকা সক্রিয়</span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-sm font-bold text-[#FF5A1F] mb-1">সেবা এলাকা</p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#15181E]">
                ঢাকার কাছেই আছি
              </h2>
              <p className="text-sm text-[#5A6470] mt-1">আপনার এলাকা বেছে দেখুন এবং দ্রুত বুক করুন।</p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {activeAreas.map((area) => {
                const active = area.slug === selectedAreaSlug;
                return (
                  <button
                    key={area.slug}
                    type="button"
                    onClick={() => setSelectedAreaSlug(area.slug)}
                    className={`min-h-[44px] px-5 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#FF5A1F] text-white border-[#FF5A1F] shadow-sm'
                        : 'bg-white text-[#15181E] border-[#ECE6E0] hover:border-[#FF5A1F]'
                    }`}
                  >
                    {area.name}
                  </button>
                );
              })}
            </div>

            {selectedAreaObj && (
              <div className="pt-2">
                <Link
                  to={`/contact?area=${encodeURIComponent(selectedAreaObj.name)}`}
                  className="btn-primary text-sm"
                >
                  <span>{selectedAreaObj.name} এলাকায় সার্ভিস বুক করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= CUSTOMER FEEDBACK (Screenshot 7) ================= */}
      <section className="bg-[#FFF4EC] py-14 border-y border-[#ECE6E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-sm font-bold text-[#FF5A1F] mb-1">গ্রাহকের কথা</p>
              <h2 className="font-heading font-bold text-3xl text-[#15181E]">
                {reviews.length > 0
                  ? 'আমাদের যাচাইকৃত গ্রাহকদের মতামত'
                  : 'আসল গ্রাহকদের মতামত শীঘ্রই যুক্ত হবে'}
              </h2>
              <p className="text-sm text-[#5A6470] mt-1">
                আমরা কোনো ভুয়া রিভিউ প্রকাশ করি না। সেবা নিয়ে থাকলে আপনার সত্য অভিজ্ঞতা আমাদের জানান।
              </p>
            </div>
            <button type="button" onClick={() => setReviewOpen(true)} className="btn-teal shrink-0">
              আপনার মতামত দিন
            </button>
          </div>

          {reviews.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
              {reviews.slice(0, 6).map((rev) => (
                <div key={rev._id} className="bg-white rounded-2xl p-5 border border-[#ECE6E0]">
                  <div className="flex items-center gap-1 mb-2.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-4 h-4 ${
                          idx < rev.rating ? 'fill-[#FF5A1F] text-[#FF5A1F]' : 'text-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#15181E] mb-4 leading-relaxed">“{rev.comment}”</p>
                  <div className="text-xs text-[#5A6470] border-t border-[#ECE6E0] pt-3 flex justify-between">
                    <strong className="text-[#15181E]">{rev.customerName}</strong>
                    <span>{rev.area}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= FAQ ACCORDION (Screenshot 7) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-sm font-bold text-[#FF5A1F] mb-1">সাধারণ জিজ্ঞাসা</p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#15181E]">
              আপনার প্রশ্নের উত্তর
            </h2>
            <p className="text-sm text-[#5A6470] mt-2">
              সেবা, খরচ ও ৫ দিনের গ্যারান্টি সম্পর্কে সাধারণ প্রশ্নগুলোর উত্তর জানুন।
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#ECE6E0] border-t border-b border-[#ECE6E0]">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left font-heading font-bold text-lg text-[#15181E] cursor-pointer py-1"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#FF5A1F] shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#15181E] shrink-0" />
                    )}
                  </button>
                  {isOpen && <p className="text-sm text-[#5A6470] mt-2.5 leading-relaxed pr-6">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ORANGE BANNER (Screenshot 8) ================= */}
      <section className="bg-[#FF5A1F] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white/90 mb-1">
              Quick Call. Quick Solution.
            </p>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
              সমস্যা যত ছোটই হোক, এখনই বুক করুন
            </h2>
            <p className="text-sm sm:text-base text-white/90 mt-1">
              বাসা, অফিস বা নতুন নির্মাণ—সঠিক সময়ে দক্ষ টেকনিশিয়ান পেতে আজই যোগাযোগ করুন।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="btn-outline bg-white text-[#15181E] border-white hover:bg-[#FFF4EC]"
            >
              BOOK A SERVICE
            </Link>
            <a href={`tel:${cleanPhone}`} className="btn-teal">
              <Phone className="w-4 h-4" />
              <span>কল করুন</span>
            </a>
            <a
              href={`https://wa.me/${whatsappNum}`}
              target="_blank"
              rel="noreferrer"
              className="btn-teal bg-[#11603A]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>হোয়াটসঅ্যাপ</span>
            </a>
          </div>
        </div>
      </section>

      <WarrantyModal open={warrantyOpen} onClose={() => setWarrantyOpen(false)} />
      <ReviewModal open={reviewOpen} onClose={() => setReviewOpen(false)} />
    </div>
  );
};
