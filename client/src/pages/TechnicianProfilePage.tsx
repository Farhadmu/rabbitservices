import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Copy, Phone, CalendarCheck, MapPin, Briefcase, Calendar, ShieldAlert, Check } from 'lucide-react';
import { api, getApiErrorMessage } from '../services/api';
import { useSiteData } from '../context/SettingsContext';
import { useToast } from '../context/ToastContext';
import type { Technician } from '../types';
import { ErrorState, LoadingState, PageMeta } from '../components/common/UiStates';

export const TechnicianProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { settings } = useSiteData();
  const { showToast } = useToast();

  const [tech, setTech] = useState<Technician | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);
    api
      .get(`/technicians/${id}`)
      .then((res) => setTech(res.data?.data || null))
      .catch((err) => setError(getApiErrorMessage(err, 'টেকনিশিয়ান প্রোফাইল পাওয়া যায়নি।')))
      .finally(() => setLoading(false));
  }, [id]);

  const handleCopyId = () => {
    if (!tech) return;
    navigator.clipboard.writeText(tech.technicianId);
    setCopied(true);
    showToast(`টেকনিশিয়ান আইডি (${tech.technicianId}) কপি হয়েছে।`, 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const cleanPhone = (settings.phone || '01712345678').replace(/[^\d+]/g, '');

  if (loading) return <LoadingState label="প্রোফাইল লোড হচ্ছে..." />;
  if (error || !tech) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <ErrorState message={error || 'টেকনিশিয়ান পাওয়া যায়নি।'} />
        <div className="text-center mt-5">
          <Link to="/team" className="btn-outline">
            টিম পেজে ফিরুন
          </Link>
        </div>
      </div>
    );
  }

  const initials = tech.name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('');

  return (
    <div className="bg-[#FFF4EC]/40 py-12">
      <PageMeta
        title={`${tech.name} (${tech.technicianId}) | Rabbit Service`}
        description={`Rabbit Service টেকনিশিয়ান প্রোফাইল: ${tech.name} — দক্ষতা: ${tech.skills.join(', ')}`}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link to="/team" className="text-sm font-semibold text-[#0F4C5C] hover:text-[#FF5A1F]">
          ← সকল টেকনিশিয়ান
        </Link>

        <div className="bg-white rounded-3xl border border-[#ECE6E0] overflow-hidden shadow-sm">
          {/* Header Banner */}
          <div className="bg-[#0F4C5C] p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FF5A1F] text-white font-heading font-extrabold text-2xl flex items-center justify-center shrink-0">
                {initials}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-[#DFF1F5]">
                    {tech.technicianId}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#E3F6EA] text-[#11603A]">
                    {tech.availabilityStatus}
                  </span>
                </div>
                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">{tech.name}</h1>
                <p className="text-xs sm:text-sm text-[#DFF1F5] mt-0.5">{tech.bio}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyId}
              className="btn-outline bg-white text-[#15181E] border-white text-xs sm:text-sm shrink-0"
            >
              {copied ? <Check className="w-4 h-4 text-[#11603A]" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'কপি হয়েছে' : `আইডি কপি (${tech.technicianId})`}</span>
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Truthful Verification Notice */}
            <div className="p-4 rounded-2xl bg-[#FFF4EC] border border-[#ECE6E0] flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#FF5A1F] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[#15181E]">
                <p className="font-bold">যাচাইকরণ তথ্য ({tech.verificationStatus})</p>
                <p className="text-[#5A6470] mt-0.5">
                  {tech.verificationNote ||
                    'এটি একটি ডেমোনস্ট্রেশন নমুনা প্রোফাইল। প্রকৃত কর্মী নিয়োগ ও পরিচয় যাচাইকরণ সরাসরি অফিসিয়াল নথিপত্রের মাধ্যমে করা হয়।'}
                </p>
              </div>
            </div>

            {/* Key Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl border border-[#ECE6E0]">
                <Briefcase className="w-5 h-5 text-[#FF5A1F] mb-1.5" />
                <p className="text-xs text-[#5A6470]">অভিজ্ঞতা</p>
                <p className="font-heading font-bold text-lg text-[#15181E]">{tech.experience}</p>
              </div>
              <div className="p-4 rounded-2xl border border-[#ECE6E0]">
                <Calendar className="w-5 h-5 text-[#0F4C5C] mb-1.5" />
                <p className="text-xs text-[#5A6470]">যোগদানের তারিখ</p>
                <p className="font-heading font-bold text-lg text-[#15181E]">
                  {new Date(tech.joiningDate).toLocaleDateString('bn-BD', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <div className="p-4 rounded-2xl border border-[#ECE6E0]">
                <MapPin className="w-5 h-5 text-[#FF5A1F] mb-1.5" />
                <p className="text-xs text-[#5A6470]">সম্পন্ন কাজ (ডেমো)</p>
                <p className="font-heading font-bold text-lg text-[#15181E]">
                  {tech.completedJobs.toLocaleString('bn-BD')}টি
                </p>
              </div>
            </div>

            {/* Skills & Areas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h2 className="font-heading font-bold text-lg text-[#15181E] mb-2.5">দক্ষতাসমূহ (Skills)</h2>
                <div className="flex flex-wrap gap-2">
                  {tech.skills.map((sk) => (
                    <span
                      key={sk}
                      className="px-3 py-1 rounded-full bg-[#FFE7DC] text-[#FF5A1F] text-xs font-semibold"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-heading font-bold text-lg text-[#15181E] mb-2.5">সেবা এলাকা</h2>
                <div className="flex flex-wrap gap-2">
                  {tech.serviceAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1 rounded-full bg-[#DFF1F5] text-[#0F4C5C] text-xs font-semibold"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-[#ECE6E0] flex flex-wrap gap-3">
              <Link to={`/contact?technician=${tech.technicianId}`} className="btn-primary flex-1 sm:flex-none">
                <CalendarCheck className="w-4 h-4" />
                <span>এই টেকনিশিয়ান বুক করুন</span>
              </Link>
              <a href={`tel:${cleanPhone}`} className="btn-teal flex-1 sm:flex-none">
                <Phone className="w-4 h-4" />
                <span>অফিস ভেরিফিকেশন কল ({settings.phone})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
