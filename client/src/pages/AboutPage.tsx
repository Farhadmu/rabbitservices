import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Target, Eye, HeartHandshake, UserPlus, CheckCircle2 } from 'lucide-react';
import { api, getApiErrorMessage } from '../services/api';
import { useToast } from '../context/ToastContext';
import { PageMeta } from '../components/common/UiStates';

export const AboutPage: React.FC = () => {
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [skills, setSkills] = useState('');
  const [experience, setExperience] = useState('');
  const [preferredServiceArea, setPreferredServiceArea] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^01[3-9]\d{8}$/.test(phone.trim())) {
      showToast('সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01712345678)।', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post('/applications', {
        name: name.trim(),
        phone: phone.trim(),
        skills: skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        experience: experience.trim(),
        preferredServiceArea: preferredServiceArea.trim(),
      });
      showToast(res.data?.message || 'আবেদন সফলভাবে জমা হয়েছে।', 'success');
      setSubmitted(true);
      setName('');
      setPhone('');
      setSkills('');
      setExperience('');
      setPreferredServiceArea('');
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white pb-16">
      <PageMeta
        title="আমাদের সম্পর্কে | Rabbit Service — Home Maintenance & Property Solutions"
        description="Rabbit Service সম্পর্কে, আমাদের মিশন, ভিশন, অঙ্গীকার এবং টেকনিশিয়ান হিসেবে যোগদানের তথ্য।"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#F7F4FF] dark:bg-[#0C0F1E] border-b border-[#E5E1F2] py-14 lg:py-16">
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <img src="/hero-maintenance.jpg" alt="About Rabbit Service" className="w-full h-full object-cover object-[75%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7F4FF] via-[#F7F4FF]/92 via-50% to-transparent dark:from-[#0C0F1E] dark:via-[#0C0F1E]/92 dark:via-50% dark:to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-[#5B14E8] mb-1">ABOUT US · RABBIT SERVICE</p>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#15181E] mb-4">
            Home Maintenance &amp; Property Solutions
          </h1>
          <div className="max-w-3xl space-y-3 text-base text-[#5A6470] leading-relaxed">
            <p>
              Rabbit Service is a professional Home Maintenance &amp; Property Solutions company serving
              residential, commercial and newly constructed properties.
            </p>
            <p>
              We provide a wide range of services, including new installations, construction-related technical
              works, renovation, interior solutions, cleaning, shifting, repairs and routine maintenance—all
              under one roof.
            </p>
            <p>
              Our focus is to deliver reliable solutions through skilled professionals, quality workmanship
              and a commitment to customer satisfaction.
            </p>
            <p className="font-heading font-bold text-xl text-[#0F1448] pt-1">
              One Call. Complete Property Solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Commitment */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rabbit-card p-7">
            <span className="w-12 h-12 rounded-xl bg-[#FFE7DC] text-[#5B14E8] flex items-center justify-center mb-4">
              <Target className="w-6 h-6" />
            </span>
            <p className="text-xs font-bold text-[#5B14E8] uppercase">OUR MISSION · Our Purpose</p>
            <h2 className="font-heading font-bold text-2xl text-[#15181E] mt-1 mb-3">আমাদের লক্ষ্য</h2>
            <p className="text-sm text-[#5A6470] leading-relaxed mb-3">
              To provide reliable and accessible solutions for every property-related need, from new
              installations and construction services to repairs, renovation and ongoing maintenance.
            </p>
            <p className="text-sm text-[#5A6470] leading-relaxed">
              We aim to make these services easier through professional workmanship and customer-focused
              support.
            </p>
          </div>

          <div className="rabbit-card p-7">
            <span className="w-12 h-12 rounded-xl bg-[#DFF1F5] text-[#0F1448] flex items-center justify-center mb-4">
              <Eye className="w-6 h-6" />
            </span>
            <p className="text-xs font-bold text-[#0F1448] uppercase">OUR VISION · Our Future</p>
            <h2 className="font-heading font-bold text-2xl text-[#15181E] mt-1 mb-3">আমাদের দৃষ্টিভঙ্গি</h2>
            <p className="text-sm text-[#5A6470] leading-relaxed mb-3">
              To become a trusted Home &amp; Property Solutions brand in Bangladesh, expanding our services
              across residential, commercial and construction sectors.
            </p>
            <p className="text-sm text-[#5A6470] leading-relaxed">
              We aspire to build a comprehensive service network that makes quality property solutions
              accessible and dependable.
            </p>
          </div>

          <div className="rabbit-card p-7 border-[#5B14E8]/40 bg-[#FFF4EC]/50">
            <span className="w-12 h-12 rounded-xl bg-[#5B14E8] text-white flex items-center justify-center mb-4">
              <HeartHandshake className="w-6 h-6" />
            </span>
            <p className="text-xs font-bold text-[#5B14E8] uppercase">OUR COMMITMENT · Our Promise</p>
            <h2 className="font-heading font-bold text-2xl text-[#15181E] mt-1 mb-3">আমাদের অঙ্গীকার</h2>
            <p className="text-sm text-[#5A6470] leading-relaxed mb-3">
              We are committed to quality workmanship, transparent communication, timely service and customer
              satisfaction. We treat every project with equal care and responsibility, building lasting
              relationships through reliable service.
            </p>
            <p className="font-heading font-bold text-lg text-[#0F1448]">Your Home, Our Responsibility.</p>
          </div>
        </div>
      </section>

      {/* 5-Day Guarantee & Team Intro */}
      <section className="bg-[#0F1448] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-[#5B14E8] font-bold text-sm mb-2">
              <ShieldCheck className="w-5 h-5" />
              <span>5-DAY FREE SERVICE GUARANTEE</span>
            </div>
            <h2 className="font-heading font-bold text-3xl text-white mb-3">
              ৫ দিনের ফ্রি সার্ভিস গ্যারান্টি
            </h2>
            <p className="text-sm text-[#DFF1F5] leading-relaxed">
              কাজ শেষ হওয়ার ৫ দিনের মধ্যে একই সমস্যা পুনরায় দেখা দিলে Rabbit Service কোনো লেবার চার্জ ছাড়াই
              ফলো-আপ সার্ভিস প্রদান করবে (যন্ত্রাংশ ও যাতায়াত খরচ আলাদাভাবে প্রযোজ্য এবং গ্যারান্টি কেবল
              মূল রিপোর্টকৃত সমস্যার ক্ষেত্রে প্রযোজ্য)।
            </p>
          </div>

          <div className="bg-white/10 rounded-2xl p-6 border border-white/15">
            <h3 className="font-heading font-bold text-xl text-white mb-2">আমাদের দক্ষ টিম পরিচিতি</h3>
            <p className="text-sm text-[#DFF1F5] mb-4">
              ইলেকট্রিক্যাল, প্লাম্বিং, এসি, রেফ্রিজারেটর, পেইন্টিং, থাই অ্যালুমিনিয়াম, গ্লাস এবং কনস্ট্রাকশন
              কারিগরি কাজে অভিজ্ঞ কর্মীদের সমন্বয়ে আমাদের টিম গঠিত।
            </p>
            <Link to="/team" className="btn-primary text-sm">
              আমাদের টিম দেখুন
            </Link>
          </div>
        </div>
      </section>

      {/* Technician Recruitment + Application Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14" id="join-team">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE7DC] text-[#5B14E8] text-xs font-bold">
              <UserPlus className="w-4 h-4" />
              <span>টেকনিশিয়ান নিয়োগ প্রক্রিয়া</span>
            </span>
            <h2 className="font-heading font-bold text-3xl text-[#15181E]">
              দক্ষ টেকনিশিয়ান হিসেবে Rabbit Service-এ যোগ দিন
            </h2>
            <p className="text-sm text-[#5A6470] leading-relaxed">
              আপনি কি এসি, ফ্রিজ, ইলেকট্রিক্যাল, প্লাম্বিং, পেইন্টিং, কার্পেন্ট্রি, থাই অ্যালুমিনিয়াম বা
              কনস্ট্রাকশন কাজে দক্ষ? নিচের ফর্মে আবেদন করুন।
            </p>
            <ul className="space-y-2.5 text-sm text-[#15181E] pt-2">
              {[
                'ধাপ ১: অনলাইনে আপনার তথ্য ও দক্ষতা জমা দিন।',
                'ধাপ ২: আমাদের অপারেশন টিম ফোনে যোগাযোগ করবে।',
                'ধাপ ৩: অফিসিয়াল নথিপত্র ও কারিগরি দক্ষতা যাচাই।',
                'ধাপ ৪: অনুমোদিত হলে নিয়মিত কাজের সুযোগ।',
              ].map((step) => (
                <li key={step} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#11603A] shrink-0" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#FFF4EC] rounded-3xl p-6 sm:p-8 border border-[#ECE6E0]">
              <h3 className="font-heading font-bold text-2xl text-[#15181E] mb-4">
                টেকনিশিয়ান আবেদন ফরম
              </h3>

              {submitted && (
                <div className="mb-5 p-4 rounded-xl bg-[#E3F6EA] border border-[#11603A]/20 text-[#11603A] text-sm font-medium">
                  আপনার আবেদনটি ডাটাবেসে সংরক্ষিত হয়েছে। আমাদের অ্যাডমিন টিম শীঘ্রই যাচাই করবে।
                </div>
              )}

              <form onSubmit={handleApplicationSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">পূর্ণ নাম *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="আপনার নাম"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#ECE6E0] bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">মোবাইল নম্বর *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#ECE6E0] bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-1">দক্ষতাসমূহ (কমা দিয়ে আলাদা করুন) *</label>
                  <input
                    type="text"
                    required
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="যেমন: এসি সার্ভিস, ইলেকট্রিক্যাল, প্লাম্বিং"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#ECE6E0] bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">অভিজ্ঞতা *</label>
                    <input
                      type="text"
                      required
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      placeholder="যেমন: ৫ বছর"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#ECE6E0] bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">পছন্দের সেবা এলাকা *</label>
                    <input
                      type="text"
                      required
                      value={preferredServiceArea}
                      onChange={(e) => setPreferredServiceArea(e.target.value)}
                      placeholder="যেমন: রামপুরা, বাড্ডা, গুলশান"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#ECE6E0] bg-white"
                    />
                  </div>
                </div>

                <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
                  {submitting ? 'জমা হচ্ছে...' : 'আবেদন জমা দিন'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
