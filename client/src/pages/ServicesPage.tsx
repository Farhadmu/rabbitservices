import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { useSiteData } from '../context/SettingsContext';
import { usePreferences } from '../context/PreferencesContext';
import type { PropertyType } from '../types';
import { EmptyState, LoadingState, PageMeta, ServiceIcon } from '../components/common/UiStates';

export const ServicesPage: React.FC = () => {
  const { categories, services, loading } = useSiteData();
  const { t } = usePreferences();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = searchParams.get('category') || 'all';
  const initialProp = searchParams.get('propertyType') || 'all';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [selectedProp, setSelectedProp] = useState<string>(initialProp);
  const [searchTerm, setSearchTerm] = useState('');

  const updateFilter = (cat: string, prop: string) => {
    setSelectedCategory(cat);
    setSelectedProp(prop);
    const next = new URLSearchParams();
    if (cat !== 'all') next.set('category', cat);
    if (prop !== 'all') next.set('propertyType', prop);
    setSearchParams(next, { replace: true });
  };

  const filteredServices = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return services.filter((svc) => {
      const catSlug = typeof svc.category === 'string' ? '' : svc.category.slug;
      const matchesCat = selectedCategory === 'all' || catSlug === selectedCategory;
      const matchesProp =
        selectedProp === 'all' || svc.propertyTypes.includes(selectedProp as PropertyType);
      const matchesSearch =
        !q ||
        svc.name.toLowerCase().includes(q) ||
        svc.nameEn.toLowerCase().includes(q) ||
        svc.description.toLowerCase().includes(q) ||
        (svc.descriptionBn || '').toLowerCase().includes(q);
      return matchesCat && matchesProp && matchesSearch;
    });
  }, [services, selectedCategory, selectedProp, searchTerm]);

  return (
    <div className="bg-white pb-16">
      <PageMeta
        title="আমাদের সার্ভিস ক্যাটালগ | Rabbit Service"
        description="Home Repair & Care, Property Maintenance & Support এবং New Construction & Installation—সব সার্ভিস দেখুন।"
      />

      {/* Page Banner with Category-Matched Background */}
      <section className="relative overflow-hidden bg-[#F7F4FF] dark:bg-[#0C0F1E] border-b border-[#E5E1F2] py-12 lg:py-16">
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <img
            src={
              selectedCategory === 'property-maintenance-support'
                ? '/hero-maintenance.jpg'
                : selectedCategory === 'new-construction-installation'
                ? '/hero-construction.jpg'
                : selectedCategory === 'home-repair-care'
                ? '/hero-repair.jpg'
                : '/hero-banner.jpg'
            }
            alt="Rabbit Service Catalog"
            className="w-full h-full object-cover object-[75%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7F4FF] via-[#F7F4FF]/88 via-45% to-transparent dark:from-[#0C0F1E] dark:via-[#0C0F1E]/88 dark:via-45% dark:to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-[#5B14E8] mb-1">{t('সম্পূর্ণ সার্ভিস ক্যাটালগ', 'Complete Service Catalog')}</p>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#15182B] mb-3">
            {t('আপনার প্রপার্টির জন্য প্রয়োজনীয় সকল সার্ভিস', 'All Services for Homes & Properties')}
          </h1>
          <p className="text-[#5A627A] max-w-2xl">
            {t(
              'তিনটি মূল ক্যাটাগরিতে আমাদের ২১টি সার্ভিস। প্রতিটি সার্ভিসের বিস্তারিত কাজের তালিকা ও অ্যাডমিন-নিয়ন্ত্রিত ডেমো মূল্য দেখতে সার্ভিস কার্ডে ক্লিক করুন।',
              'Explore 21 specialized services across 3 core categories. Click any service card to view detailed tasks and sample pricing.'
            )}
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-white rounded-2xl border border-[#ECE6E0] p-4 sm:p-5 space-y-4 shadow-sm">
          <div className="flex flex-col md:flex-row gap-3 justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#5A6470] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="সার্ভিস খুঁজুন (যেমন: AC, Plumbing, Painting)..."
                className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#ECE6E0] focus:border-[#5B14E8] outline-none text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {(['all', 'Residential', 'Commercial', 'New Construction'] as const).map((prop) => (
                <button
                  key={prop}
                  type="button"
                  onClick={() => updateFilter(selectedCategory, prop)}
                  className={`min-h-[40px] px-3.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    selectedProp === prop
                      ? 'bg-[#0F1448] text-white border-[#0F1448]'
                      : 'bg-white text-[#15181E] border-[#ECE6E0] hover:border-[#0F1448]'
                  }`}
                >
                  {prop === 'all' ? 'সব প্রপার্টি' : prop}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#ECE6E0]">
            <button
              type="button"
              onClick={() => updateFilter('all', selectedProp)}
              className={`min-h-[40px] px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#5B14E8] text-white'
                  : 'bg-[#FFF4EC] text-[#15181E] hover:bg-[#FFE7DC]'
              }`}
            >
              সব ক্যাটাগরি ({services.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                type="button"
                onClick={() => updateFilter(cat.slug, selectedProp)}
                className={`min-h-[40px] px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat.slug
                    ? 'bg-[#5B14E8] text-white'
                    : 'bg-[#FFF4EC] text-[#15181E] hover:bg-[#FFE7DC]'
                }`}
              >
                {cat.categoryNumber}. {cat.nameEn}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {loading ? (
          <LoadingState />
        ) : filteredServices.length === 0 ? (
          <EmptyState
            title="কোনো সার্ভিস পাওয়া যায়নি"
            subtitle="আপনার সার্চ বা ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।"
            action={
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  updateFilter('all', 'all');
                }}
                className="btn-primary text-sm"
              >
                ফিল্টার রিসেট করুন
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((svc) => {
              const cat = typeof svc.category === 'string' ? null : svc.category;
              return (
                <div key={svc._id} className="rabbit-card p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="w-11 h-11 rounded-xl bg-[#FFE7DC] text-[#5B14E8] flex items-center justify-center">
                        <ServiceIcon name={svc.icon} className="w-5 h-5" />
                      </span>
                      {cat && (
                        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#DFF1F5] text-[#0F1448]">
                          {cat.nameEn}
                        </span>
                      )}
                    </div>

                    <h2 className="font-heading font-bold text-xl text-[#15181E] mb-0.5">{t(svc.name, svc.nameEn)}</h2>
                    <p className="text-xs font-semibold text-[#5A6470] mb-2">{t(svc.nameEn, svc.name)}</p>
                    <p className="text-sm text-[#5A6470] line-clamp-2 mb-4">
                      {t(svc.descriptionBn || svc.description, svc.description)}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {svc.propertyTypes.map((pt) => (
                        <span
                          key={pt}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-[#FFF4EC] text-[#15181E] border border-[#ECE6E0]"
                        >
                          {pt}
                        </span>
                      ))}
                    </div>

                    {svc.tasks.length > 0 && (
                      <ul className="space-y-1 mb-4 text-xs text-[#5A6470]">
                        {svc.tasks.slice(0, 2).map((t) => (
                          <li key={t.title} className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#11603A] shrink-0" />
                            <span className="truncate">{t.titleBn || t.title}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#ECE6E0] space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#5A6470]">
                      <span className="font-bold text-sm text-[#5B14E8]">
                        শুরু ৳{svc.startingPrice.toLocaleString('bn-BD')} {svc.isDemoPrice ? '(ডেমো)' : ''}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {svc.estimatedDuration}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Link to={`/services/${svc.slug}`} className="btn-outline text-xs min-h-[40px]">
                        বিস্তারিত দেখুন
                      </Link>
                      <Link to={`/contact?service=${svc._id}`} className="btn-primary text-xs min-h-[40px]">
                        বুক করুন <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
