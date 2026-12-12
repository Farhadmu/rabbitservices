import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Building2, HardHat, KeyRound, Briefcase, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useSiteData } from '../context/SettingsContext';
import { PageMeta, ServiceIcon } from '../components/common/UiStates';

const TARGET_SECTORS = [
  {
    title: 'Residential Property Owners',
    titleBn: 'আবাসিক বাড়ি ও ফ্ল্যাট মালিক',
    icon: Home,
    desc: 'নিয়মিত মেরামত, এসি/ফ্রিজ সার্ভিসিং, প্লাম্বিং, ইলেকট্রিক্যাল, পেইন্টিং ও ডিপ ক্লিনিং।',
    propertyType: 'Residential',
  },
  {
    title: 'Commercial Property Owners',
    titleBn: 'কমার্শিয়াল ভবন ও মালিকপক্ষ',
    icon: Building2,
    desc: 'অফিস স্পেস, ফ্লোর মেইনটেন্যান্স, স্যানিটারি ও ওয়াটার সাপ্লাই সাপোর্ট এবং রেনোভেশন।',
    propertyType: 'Commercial',
  },
  {
    title: 'Newly Constructed Properties',
    titleBn: 'নতুন নির্মাণাধীন ও হ্যান্ডওভার প্রপার্টি',
    icon: HardHat,
    desc: 'সম্পূর্ণ ইলেকট্রিক্যাল ওয়্যারিং, প্লাম্বিং লাইন, এসএস ও থাই অ্যালুমিনিয়াম, গ্লাস ও ইনটেরিয়র ফিনিশিং।',
    propertyType: 'New Construction',
  },
  {
    title: 'Tenants',
    titleBn: 'ভাড়াটিয়া ও নতুন বাসায় ওঠা পরিবার',
    icon: KeyRound,
    desc: 'বাসা শিফটিং/রিলোকেশন, লক পরিবর্তন, ফ্যান-লাইট ফিটিং, এসি ইনস্টলেশন ও ডিপ ক্লিনিং।',
    propertyType: 'Residential',
  },
  {
    title: 'Offices & Business Establishments',
    titleBn: 'অফিস ও ব্যবসায়িক প্রতিষ্ঠান',
    icon: Briefcase,
    desc: 'অফিস রিলোকেশন, গ্লাস পার্টিশন, টেকনিক্যাল সাপোর্ট ও জরুরি কারিগরি রক্ষণাবেক্ষণ।',
    propertyType: 'Commercial',
  },
];

const BUSINESS_SCOPE = [
  { en: 'Repairs', bn: 'জরুরি ও নিয়মিত মেরামত' },
  { en: 'Maintenance', bn: 'রুটিন প্রপার্টি রক্ষণাবেক্ষণ' },
  { en: 'New Installations', bn: 'নতুন যন্ত্রপাতি ও লাইন ইনস্টলেশন' },
  { en: 'Construction-Related Technical Works', bn: 'নির্মাণ-সম্পর্কিত কারিগরি কাজ' },
  { en: 'Renovation', bn: 'বাসা ও অফিস রেনোভেশন' },
  { en: 'Interior Solutions', bn: 'ইনটেরিয়র ডেকোরেশন ও ফিনিশিং' },
  { en: 'Cleaning', bn: 'রেসিডেনশিয়াল ও কমার্শিয়াল ডিপ ক্লিনিং' },
  { en: 'Shifting', bn: 'হোম ও অফিস রিলোকেশন/শিফটিং' },
  { en: 'Property Support', bn: 'সমন্বিত প্রপার্টি সাপোর্ট' },
];

export const SolutionsPage: React.FC = () => {
  const { categories } = useSiteData();

  return (
    <div className="bg-white pb-16">
      <PageMeta
        title="আমাদের সলিউশন | Rabbit Service — Complete Property Solutions"
        description="আবাসিক, কমার্শিয়াল ও নতুন নির্মাণাধীন প্রপার্টির জন্য Rabbit Service এর পূর্ণাঙ্গ প্রপার্টি সলিউশন।"
      />

      <section className="relative overflow-hidden bg-[#0F1448] text-white py-14 lg:py-20">
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <img src="/hero-construction.jpg" alt="Rabbit Service Property Solutions" className="w-full h-full object-cover object-right opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1448] via-[#0F1448]/85 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-[#5B14E8] mb-2">OUR SOLUTIONS</p>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white mb-4">
            Complete Home &amp; Property Solutions
          </h1>
          <p className="text-base sm:text-lg text-[#DFF1F5] max-w-3xl">
            Rabbit Service কেবল ছোটখাটো হোম রিপেয়ার সেবা নয়; আমরা আবাসিক, কমার্শিয়াল এবং নতুন নির্মিত
            প্রপার্টির জন্য সম্পূর্ণ কারিগরি, মেইনটেন্যান্স, ইনস্টলেশন ও রেনোভেশন সলিউশন প্রদান করি।
          </p>
        </div>
      </section>

      {/* Target Customers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-8">
          <p className="text-sm font-bold text-[#5B14E8] mb-1">কাদের জন্য আমাদের সেবা</p>
          <h2 className="font-heading font-bold text-3xl text-[#15181E]">আমাদের টার্গেট প্রপার্টি ও গ্রাহক</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TARGET_SECTORS.map((sec) => {
            const Icon = sec.icon;
            return (
              <div key={sec.title} className="rabbit-card p-6 flex flex-col justify-between">
                <div>
                  <span className="w-12 h-12 rounded-xl bg-[#FFE7DC] text-[#5B14E8] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </span>
                  <p className="text-xs font-bold text-[#0F1448] uppercase mb-0.5">{sec.title}</p>
                  <h3 className="font-heading font-bold text-xl text-[#15181E] mb-2">{sec.titleBn}</h3>
                  <p className="text-sm text-[#5A6470] mb-4">{sec.desc}</p>
                </div>
                <Link
                  to={`/services?propertyType=${encodeURIComponent(sec.propertyType)}`}
                  className="text-sm font-bold text-[#5B14E8] inline-flex items-center gap-1.5 hover:underline"
                >
                  <span>সংশ্লিষ্ট সার্ভিস দেখুন</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9 Business Scopes */}
      <section className="bg-[#FFF4EC] py-14 border-y border-[#ECE6E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-sm font-bold text-[#5B14E8] mb-1">BUSINESS SCOPE</p>
            <h2 className="font-heading font-bold text-3xl text-[#15181E]">এক ছাদের নিচে আমাদের ৯টি সেবার পরিধি</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BUSINESS_SCOPE.map((item) => (
              <div key={item.en} className="bg-white rounded-xl p-4 border border-[#ECE6E0] flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#11603A] shrink-0" />
                <div>
                  <p className="font-heading font-bold text-base text-[#15181E]">{item.en}</p>
                  <p className="text-xs text-[#5A6470]">{item.bn}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Category Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-[#5B14E8] mb-1">তিনটি কোর পিলার</p>
            <h2 className="font-heading font-bold text-3xl text-[#15181E]">ক্যাটাগরি অনুযায়ী বিস্তারিত</h2>
          </div>
          <Link to="/contact" className="btn-primary text-sm">
            BOOK A SERVICE
          </Link>
        </div>

        <div className="space-y-6">
          {categories.map((cat) => (
            <div key={cat._id} className="rabbit-card p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#ECE6E0]">
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-xl bg-[#FFE7DC] text-[#5B14E8] flex items-center justify-center shrink-0">
                    <ServiceIcon name={cat.icon} className="w-6 h-6" />
                  </span>
                  <div>
                    <span className="text-xs font-bold text-[#0F1448]">CATEGORY {cat.categoryNumber}</span>
                    <h3 className="font-heading font-bold text-2xl text-[#15181E]">
                      {cat.nameEn} — {cat.name}
                    </h3>
                    <p className="text-sm text-[#5A6470]">{cat.description}</p>
                  </div>
                </div>
                <Link to={`/services?category=${cat.slug}`} className="btn-teal text-sm shrink-0">
                  এই ক্যাটাগরি দেখুন
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-5">
                {(cat.services || []).map((svc) => (
                  <Link
                    key={svc._id}
                    to={`/services/${svc.slug}`}
                    className="p-3 rounded-xl border border-[#ECE6E0] hover:border-[#5B14E8] hover:bg-[#FFF4EC]/60 transition-colors flex items-center justify-between gap-2 text-sm font-medium"
                  >
                    <span className="truncate">{svc.name}</span>
                    <ArrowRight className="w-4 h-4 text-[#5B14E8] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
