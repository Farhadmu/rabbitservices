import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, CheckCircle2, Phone, Info } from 'lucide-react';
import { api, getApiErrorMessage } from '../services/api';
import { useSiteData } from '../context/SettingsContext';
import type { Technician } from '../types';
import { EmptyState, ErrorState, LoadingState, PageMeta } from '../components/common/UiStates';

export const TeamPage: React.FC = () => {
  const { settings } = useSiteData();
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [areaFilter, setAreaFilter] = useState('all');

  const fetchTeam = () => {
    setLoading(true);
    setError(null);
    api
      .get('/technicians')
      .then((res) => setTechnicians(res.data?.data || []))
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchTeam();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return technicians.filter((t) => {
      const matchesArea = areaFilter === 'all' || t.serviceAreas.includes(areaFilter);
      const matchesSearch =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.technicianId.toLowerCase().includes(q) ||
        t.skills.some((s) => s.toLowerCase().includes(q));
      return matchesArea && matchesSearch;
    });
  }, [technicians, search, areaFilter]);

  const cleanPhone = (settings.phone || '01712345678').replace(/[^\d+]/g, '');

  return (
    <div className="bg-white pb-16">
      <PageMeta
        title="আমাদের টিম | Rabbit Service Technicians"
        description="Rabbit Service এর দক্ষ টেকনিশিয়ান টিম পরিচিতি ও প্রোফাইল।"
      />

      <section className="relative overflow-hidden bg-[#F7F4FF] dark:bg-[#0C0F1E] border-b border-[#E5E1F2] py-12 lg:py-16">
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <img src="/hero-repair.jpg" alt="Rabbit Service Technicians" className="w-full h-full object-cover object-[75%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7F4FF] via-[#F7F4FF]/90 via-48% to-transparent dark:from-[#0C0F1E] dark:via-[#0C0F1E]/90 dark:via-48% dark:to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-[#5B14E8] mb-1">আমাদের টিম</p>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#15181E] mb-3">
            যাঁদের হাতে আপনার প্রপার্টির দায়িত্ব
          </h1>
          <div className="inline-flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-[#ECE6E0] text-xs sm:text-sm text-[#5A6470] max-w-3xl">
            <Info className="w-4 h-4 text-[#0F1448] shrink-0 mt-0.5" />
            <span>
              <strong>ডেমোনস্ট্রেশন নোট:</strong> নিচের প্রোফাইলগুলো ওয়েবসাইট প্রদর্শনের জন্য নমুনা (Sample/Demo) ডেটা।
              কোনো নমুনা প্রোফাইলের এনআইডি বা প্রশিক্ষণ বাস্তবে যাচাইকৃত বলে দাবি করা হয় না।
            </span>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#5A6470] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="নাম, আইডি (RS-101) বা দক্ষতা দিয়ে খুঁজুন..."
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#ECE6E0] text-sm"
            />
          </div>
          <select
            value={areaFilter}
            onChange={(e) => setAreaFilter(e.target.value)}
            className="h-11 px-4 rounded-xl border border-[#ECE6E0] bg-white text-sm"
          >
            <option value="all">সকল এলাকা</option>
            {settings.serviceAreas.map((a) => (
              <option key={a.slug} value={a.name}>
                {a.name}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={fetchTeam} />
        ) : filtered.length === 0 ? (
          <EmptyState title="কোনো টেকনিশিয়ান পাওয়া যায়নি" subtitle="সার্চ বা এলাকা পরিবর্তন করে দেখুন।" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((tech) => {
              const initials = tech.name
                .split(' ')
                .slice(0, 2)
                .map((p) => p[0])
                .join('');
              return (
                <div key={tech._id} className="rabbit-card overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="bg-[#0F1448] p-4 flex items-center gap-3 text-white">
                      <div className="w-12 h-12 rounded-full bg-[#5B14E8] text-white font-heading font-bold flex items-center justify-center shrink-0">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono text-[#DFF1F5]">{tech.technicianId}</p>
                        <h2 className="font-heading font-bold text-base text-white truncate">{tech.name}</h2>
                      </div>
                    </div>

                    <div className="p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E3F6EA] text-[#11603A] text-[11px] font-bold">
                          <CheckCircle2 className="w-3 h-3" />
                          {tech.isSampleProfile ? 'নমুনা প্রোফাইল' : tech.verificationStatus}
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                            tech.availabilityStatus === 'Active'
                              ? 'bg-[#DFF1F5] text-[#0F1448]'
                              : tech.availabilityStatus === 'Busy'
                              ? 'bg-[#FFE7DC] text-[#5B14E8]'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {tech.availabilityStatus}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {tech.skills.slice(0, 4).map((sk) => (
                          <span
                            key={sk}
                            className="px-2.5 py-0.5 rounded-full bg-[#FFE7DC] text-[#5B14E8] text-xs font-medium"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>

                      <p className="text-xs text-[#5A6470]">
                        অভিজ্ঞতা: <strong className="text-[#15181E]">{tech.experience}</strong>
                      </p>
                      <p className="text-xs text-[#5A6470]">এলাকা: {tech.serviceAreas.join(', ')}</p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 grid grid-cols-2 gap-2">
                    <Link
                      to={`/team/${tech.technicianId}`}
                      className="btn-outline text-xs px-2 min-h-[38px]"
                    >
                      প্রোফাইল দেখুন
                    </Link>
                    <a href={`tel:${cleanPhone}`} className="btn-teal text-xs px-2 min-h-[38px]">
                      <Phone className="w-3.5 h-3.5" />
                      <span>অফিস যাচাই</span>
                    </a>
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
