import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Phone,
  CalendarCheck,
  Clock,
  CheckCircle2,
  Search,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ShieldCheck,
  Info,
} from 'lucide-react';
import { api, getApiErrorMessage } from '../services/api';
import { useSiteData } from '../context/SettingsContext';
import { usePreferences } from '../context/PreferencesContext';
import type { ServiceCategory, ServiceItem, Technician } from '../types';
import { ServiceIllustration } from '../components/common/Illustrations';
import { ErrorState, LoadingState, PageMeta, ServiceIcon } from '../components/common/UiStates';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { settings } = useSiteData();
  const { t } = usePreferences();

  const [service, setService] = useState<ServiceItem | null>(null);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [priceSearch, setPriceSearch] = useState('');
  const [openFaq, setOpenFaq] = useState<number>(0);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setError(null);
    api
      .get(`/services/${slug}`)
      .then((res) => {
        setService(res.data?.data?.service || null);
        setTechnicians(res.data?.data?.technicians || []);
      })
      .catch((err) => {
        setError(getApiErrorMessage(err, 'সার্ভিসের তথ্য লোড করা যায়নি।'));
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const filteredPrices = useMemo(() => {
    if (!service) return [];
    const q = priceSearch.trim().toLowerCase();
    if (!q) return service.pricingItems;
    return service.pricingItems.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.nameBn || '').toLowerCase().includes(q)
    );
  }, [service, priceSearch]);

  const cleanPhone = (settings.phone || '01712345678').replace(/[^\d+]/g, '');

  if (loading) return <LoadingState label="সার্ভিসের বিস্তারিত লোড হচ্ছে..." />;
  if (error || !service) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <ErrorState message={error || 'সার্ভিসটি পাওয়া যায়নি।'} />
        <div className="text-center mt-6">
          <Link to="/services" className="btn-outline">
            সব সার্ভিস দেখুন
          </Link>
        </div>
      </div>
    );
  }

  const category = typeof service.category === 'string' ? null : (service.category as ServiceCategory);

  const heroBgImage =
    service.slug === 'ac-servicing-repair'
      ? '/hero-banner.jpg'
      : category?.slug === 'property-maintenance-support'
      ? '/hero-maintenance.jpg'
      : category?.slug === 'new-construction-installation'
      ? '/hero-construction.jpg'
      : '/hero-repair.jpg';

  return (
    <div className="bg-white pb-24 lg:pb-16">
      <PageMeta
        title={`${service.nameEn} | Rabbit Service`}
        description={service.descriptionBn || service.description}
      />

      {/* Breadcrumb + Hero with Service-Matched Background Image */}
      <section className="relative overflow-hidden bg-[#F7F4FF] dark:bg-[#0C0F1E] border-b border-[#E5E1F2] py-10 lg:py-14">
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <img
            src={heroBgImage}
            alt={service.nameEn}
            className="w-full h-full object-cover object-[72%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7F4FF] via-[#F7F4FF]/88 via-45% to-[#F7F4FF]/20 dark:from-[#0C0F1E] dark:via-[#0C0F1E]/88 dark:via-45% dark:to-[#0C0F1E]/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#5A6470] mb-6 flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-[#5B14E8]">হোম</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-[#5B14E8]">সার্ভিস</Link>
            {category && (
              <>
                <span>/</span>
                <Link to={`/services?category=${category.slug}`} className="hover:text-[#5B14E8]">
                  {category.nameEn}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-[#15181E] font-semibold">{service.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {category && (
                  <span className="px-3 py-1 rounded-full bg-[#DFF1F5] text-[#0F1448] text-xs font-bold">
                    {category.nameEn}
                  </span>
                )}
                {service.propertyTypes.map((pt) => (
                  <span
                    key={pt}
                    className="px-3 py-1 rounded-full bg-white border border-[#ECE6E0] text-xs font-semibold text-[#15181E]"
                  >
                    {pt}
                  </span>
                ))}
              </div>

              <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#15181E]">
                {t(service.name, service.nameEn)}
              </h1>
              <p className="text-sm font-semibold text-[#5B14E8]">{t(service.nameEn, service.name)}</p>
              <p className="text-base text-[#5A6470] leading-relaxed">
                {t(service.descriptionBn || service.description, service.description)}
              </p>

              {service.isDraftContent && (
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[#ECE6E0] text-xs text-[#5A6470]">
                  <Info className="w-4 h-4 text-[#0F1448] shrink-0 mt-0.5" />
                  <span>
                    খসড়া বিবরণ ও নমুনা মূল্য (অ্যাডমিন প্যানেল থেকে কোম্পানির চূড়ান্ত তথ্য অনুযায়ী পরিবর্তনযোগ্য)।
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2 text-sm">
                <span className="font-heading font-bold text-xl text-[#5B14E8]">
                  শুরু ৳{service.startingPrice.toLocaleString('bn-BD')} থেকে {service.isDemoPrice ? '(ডেমো)' : ''}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#5A6470]">
                  <Clock className="w-4 h-4 text-[#0F1448]" />
                  সম্ভাব্য সময়: <strong className="text-[#15181E]">{service.estimatedDuration}</strong>
                </span>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={`/contact?service=${service._id}&category=${category?._id || ''}`}
                  className="btn-primary"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>BOOK THIS SERVICE</span>
                </Link>
                <a href={`tel:${cleanPhone}`} className="btn-teal">
                  <Phone className="w-4 h-4" />
                  <span>CALL NOW</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:hidden rounded-2xl overflow-hidden border border-[#E5E1F2] shadow-sm mb-4">
                <img src={heroBgImage} alt={service.nameEn} className="w-full h-48 object-cover" />
              </div>
              <div className="hidden lg:block">
                <ServiceIllustration type={service.illustrationType} className="w-full max-w-sm ml-auto h-auto opacity-95 drop-shadow-md" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-14">
        {/* Tasks & Details + Benefits */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <h2 className="font-heading font-bold text-2xl text-[#15181E] mb-4">
              এই সার্ভিসে যা যা করা হয় (Tasks &amp; Service Details)
            </h2>
            <div className="space-y-3">
              {service.tasks.map((task) => (
                <div key={task.title} className="p-4 rounded-2xl border border-[#ECE6E0] bg-white flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#11603A] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading font-bold text-base text-[#15181E]">
                      {task.titleBn || task.title}
                    </h3>
                    {task.titleBn && <p className="text-xs font-medium text-[#0F1448]">{task.title}</p>}
                    {task.description && <p className="text-sm text-[#5A6470] mt-1">{task.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-2xl bg-[#FFF4EC] border border-[#ECE6E0]">
              <h3 className="font-heading font-bold text-xl text-[#15181E] mb-3">সার্ভিসের সুবিধাসমূহ</h3>
              <ul className="space-y-2.5 text-sm text-[#15181E]">
                {(service.benefits.length > 0
                  ? service.benefits
                  : ['দক্ষ ও অভিজ্ঞ টেকনিশিয়ান', 'কাজের আগে স্বচ্ছ আলোচনা', '৫ দিনের ফ্রি সার্ভিস গ্যারান্টি']
                ).map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#5B14E8] shrink-0 mt-1" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-[#0F1448] text-white">
              <div className="flex items-center gap-2.5 mb-2">
                <ShieldCheck className="w-5 h-5 text-[#5B14E8]" />
                <h3 className="font-heading font-bold text-lg text-white">৫ দিনের ফ্রি সার্ভিস গ্যারান্টি</h3>
              </div>
              <p className="text-xs text-[#DFF1F5] leading-relaxed">
                সার্ভিস সম্পন্ন হওয়ার ৫ দিনের মধ্যে মূল রিপোর্টকৃত একই সমস্যা পুনরায় দেখা দিলে লেবার চার্জ ছাড়াই
                ফলো-আপ সার্ভিস পাবেন (শর্তাবলী প্রযোজ্য)।
              </p>
            </div>
          </div>
        </section>

        {/* Searchable Pricing Table (MongoDB-backed Demo Prices) */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="font-heading font-bold text-2xl text-[#15181E]">
                সার্ভিস মূল্য তালিকা (ডেমো রেট)
              </h2>
              <p className="text-xs text-[#5A6470]">
                সকল দাম MongoDB ডাটাবেস থেকে প্রদর্শিত এবং অ্যাডমিন প্যানেল থেকে পরিবর্তনযোগ্য।
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#5A6470] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={priceSearch}
                onChange={(e) => setPriceSearch(e.target.value)}
                placeholder="আইটেম বা কাজের নাম খুঁজুন..."
                className="w-full h-10 pl-9 pr-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#ECE6E0]">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-[#FFF4EC] text-[#15181E] font-heading">
                <tr>
                  <th className="py-3.5 px-4 font-bold">কাজের বিবরণ</th>
                  <th className="py-3.5 px-4 font-bold">একক</th>
                  <th className="py-3.5 px-4 font-bold text-right">সম্ভাব্য দাম</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE6E0]">
                {filteredPrices.map((item) => (
                  <tr key={item.name} className="hover:bg-[#FFF4EC]/40">
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#15181E]">{item.nameBn || item.name}</p>
                      {item.nameBn && <p className="text-xs text-[#5A6470]">{item.name}</p>}
                    </td>
                    <td className="py-3.5 px-4 text-[#5A6470]">{item.unit || 'প্রতি সার্ভিস'}</td>
                    <td className="py-3.5 px-4 text-right font-bold text-[#5B14E8]">
                      {item.priceLabel || `৳${item.priceAmount.toLocaleString('bn-BD')} (ডেমো)`}
                    </td>
                  </tr>
                ))}
                {filteredPrices.length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-6 px-4 text-center text-[#5A6470]">
                      কোনো মূল্য আইটেম পাওয়া যায়নি।
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Work Process */}
        <section className="bg-[#FFF4EC] rounded-3xl p-6 sm:p-8 border border-[#ECE6E0]">
          <h2 className="font-heading font-bold text-2xl text-[#15181E] mb-6">কাজের ধাপসমূহ (Work Process)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { n: '০১', t: 'বুকিং সাবমিট', d: 'সমস্যা ও ঠিকানা দিয়ে অনলাইনে বা ফোনে রিকোয়েস্ট দিন।' },
              { n: '০২', t: 'পরিদর্শন ও দাম চূড়ান্ত', d: 'টেকনিশিয়ান সমস্যা দেখে কাজের চূড়ান্ত খরচ জানাবেন।' },
              { n: '০৩', t: 'সুরক্ষিত কাজ সম্পন্ন', d: 'সঠিক টুলস ও দক্ষতায় মানসম্মত কাজ সম্পন্ন।' },
              { n: '০৪', t: '৫ দিনের গ্যারান্টি', d: 'কাজ বুঝে নেওয়ার পর ৫ দিন লেবার-ফ্রি সাপোর্ট।' },
            ].map((s) => (
              <div key={s.n} className="bg-white p-4 rounded-2xl border border-[#ECE6E0]">
                <span className="inline-flex w-8 h-8 rounded-full bg-[#5B14E8] text-white text-xs font-bold items-center justify-center mb-2">
                  {s.n}
                </span>
                <h3 className="font-heading font-bold text-base mb-1">{s.t}</h3>
                <p className="text-xs text-[#5A6470]">{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Relevant Technicians (Shared MongoDB Collection) */}
        {technicians.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-heading font-bold text-2xl text-[#15181E]">
                সংশ্লিষ্ট টেকনিশিয়ান (নমুনা প্রোফাইল)
              </h2>
              <Link to="/team" className="text-sm font-bold text-[#5B14E8] hover:underline">
                সকল টেকনিশিয়ান →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {technicians.map((tech) => (
                <div key={tech._id} className="rabbit-card p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-mono text-[#0F1448] font-bold">{tech.technicianId}</p>
                    <h3 className="font-heading font-bold text-lg text-[#15181E]">{tech.name}</h3>
                    <p className="text-xs text-[#5A6470]">
                      {tech.experience} অভিজ্ঞতা · {tech.serviceAreas.slice(0, 2).join(', ')}
                    </p>
                  </div>
                  <Link to={`/team/${tech.technicianId}`} className="btn-outline text-xs min-h-[38px] px-3 shrink-0">
                    প্রোফাইল
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Service FAQs */}
        {service.faqs.length > 0 && (
          <section>
            <h2 className="font-heading font-bold text-2xl text-[#15181E] mb-4">সার্ভিস বিষয়ক সাধারণ প্রশ্ন</h2>
            <div className="divide-y divide-[#ECE6E0] border-y border-[#ECE6E0]">
              {service.faqs.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={faq.question} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      className="w-full flex items-center justify-between text-left font-heading font-bold text-base cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      {open ? <ChevronUp className="w-5 h-5 text-[#5B14E8]" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                    {open && <p className="text-sm text-[#5A6470] mt-2">{faq.answer}</p>}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Related Services */}
        {service.relatedServices && service.relatedServices.length > 0 && (
          <section>
            <h2 className="font-heading font-bold text-2xl text-[#15181E] mb-5">সম্পর্কিত অন্যান্য সার্ভিস</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {service.relatedServices.map((rel) => (
                <Link key={rel._id} to={`/services/${rel.slug}`} className="rabbit-card p-5 block">
                  <div className="w-10 h-10 rounded-xl bg-[#FFE7DC] text-[#5B14E8] flex items-center justify-center mb-3">
                    <ServiceIcon name={rel.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#15181E] mb-1">{rel.name}</h3>
                  <p className="text-xs font-bold text-[#5B14E8] inline-flex items-center gap-1">
                    বিস্তারিত দেখুন <ArrowRight className="w-3.5 h-3.5" />
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Fixed Booking CTA above Call/WhatsApp bar */}
      <div className="lg:hidden fixed bottom-[60px] left-0 right-0 z-30 px-3 py-2 bg-[#FFF4EC] border-t border-[#ECE6E0]">
        <Link to={`/contact?service=${service._id}`} className="btn-primary w-full text-sm">
          <CalendarCheck className="w-4 h-4" />
          <span>এই সার্ভিস বুক করুন — শুরু ৳{service.startingPrice.toLocaleString('bn-BD')}</span>
        </Link>
      </div>
    </div>
  );
};
