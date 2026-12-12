import React, { useEffect, useState } from 'react';
import {
  Wrench,
  Zap,
  Droplets,
  Wind,
  Snowflake,
  Paintbrush,
  Hammer,
  Sparkles,
  Truck,
  Shield,
  Lock,
  KeyRound,
  Layers,
  Bath,
  Pipette,
  Filter,
  LayoutGrid,
  Cpu,
  Cable,
  Square,
  Sofa,
  HardHat,
  Flame,
  Building2,
  X,
  CheckCircle2,
  AlertTriangle,
  Star,
} from 'lucide-react';
import { api, getApiErrorMessage } from '../../services/api';
import { useSiteData } from '../../context/SettingsContext';
import { useToast } from '../../context/ToastContext';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  wrench: Wrench,
  zap: Zap,
  droplets: Droplets,
  wind: Wind,
  snowflake: Snowflake,
  paintbrush: Paintbrush,
  hammer: Hammer,
  sparkles: Sparkles,
  truck: Truck,
  shield: Shield,
  lock: Lock,
  'key-round': KeyRound,
  layers: Layers,
  bath: Bath,
  pipette: Pipette,
  filter: Filter,
  'layout-grid': LayoutGrid,
  cpu: Cpu,
  cable: Cable,
  square: Square,
  sofa: Sofa,
  'hard-hat': HardHat,
  flame: Flame,
  building: Building2,
};

export const ServiceIcon: React.FC<{ name?: string; className?: string }> = ({
  name = 'wrench',
  className = 'w-5 h-5',
}) => {
  const Icon = ICON_MAP[name] || Wrench;
  return <Icon className={className} />;
};

export const LoadingState: React.FC<{ label?: string }> = ({ label = 'তথ্য লোড হচ্ছে...' }) => (
  <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
    <div className="w-10 h-10 rounded-full border-4 border-[#FFE7DC] border-t-[#5B14E8] animate-spin mb-3" />
    <p className="text-[#5A6470] text-sm font-medium">{label}</p>
  </div>
);

export const EmptyState: React.FC<{ title: string; subtitle?: string; action?: React.ReactNode }> = ({
  title,
  subtitle,
  action,
}) => (
  <div className="rounded-2xl border border-[#ECE6E0] bg-[#FFF4EC]/60 py-12 px-6 text-center">
    <p className="font-heading font-bold text-lg text-[#15181E] mb-1">{title}</p>
    {subtitle && <p className="text-sm text-[#5A6470] max-w-md mx-auto mb-4">{subtitle}</p>}
    {action}
  </div>
);

export const ErrorState: React.FC<{ message: string; onRetry?: () => void }> = ({ message, onRetry }) => (
  <div className="rounded-2xl border border-red-200 bg-red-50 py-10 px-6 text-center">
    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
    <p className="font-semibold text-red-800 mb-3">{message}</p>
    {onRetry && (
      <button type="button" onClick={onRetry} className="btn-primary text-sm">
        আবার চেষ্টা করুন
      </button>
    )}
  </div>
);

export const PageMeta: React.FC<{ title: string; description: string }> = ({ title, description }) => {
  const { settings } = useSiteData();

  useEffect(() => {
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);

    // LocalBusiness structured data
    const scriptId = 'rabbit-localbusiness-ld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: settings.companyName,
      description: 'An All-in-One Home Maintenance, Repair & Property Solutions Company.',
      email: settings.email,
      telephone: settings.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: settings.officeAddress,
        addressLocality: 'Dhaka',
        addressCountry: 'BD',
      },
    });
  }, [title, description, settings]);

  return null;
};

export const WarrantyModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const { settings } = useSiteData();
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="warranty-modal-title"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 border border-[#ECE6E0] shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-[#FFF4EC] text-[#5A6470]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DFF1F5] text-[#0F1448] text-xs font-bold mb-3">
          {settings.warrantySettings.title}
        </div>
        <h3 id="warranty-modal-title" className="font-heading text-2xl font-bold text-[#15181E] mb-2">
          {settings.warrantySettings.titleBn}
        </h3>
        <p className="text-sm text-[#5A6470] mb-4">{settings.warrantySettings.summary}</p>

        <div className="bg-[#FFF4EC] rounded-xl p-4 border border-[#ECE6E0]">
          <p className="text-xs font-bold uppercase tracking-wide text-[#5B14E8] mb-2">
            শর্তাবলী (Terms &amp; Conditions)
          </p>
          <ul className="space-y-2.5 text-sm text-[#15181E]">
            {settings.warrantySettings.terms.map((term, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#11603A] shrink-0 mt-1" />
                <span>{term}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex justify-end">
          <button type="button" onClick={onClose} className="btn-teal">
            বুঝেছি
          </button>
        </div>
      </div>
    </div>
  );
};

export const ReviewModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const { services, settings } = useSiteData();
  const { showToast } = useToast();

  const [customerName, setCustomerName] = useState('');
  const [area, setArea] = useState(settings.serviceAreas[0]?.name || 'রামপুরা');
  const [serviceId, setServiceId] = useState('');
  const [bookingId, setBookingId] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const selectedService = services.find((s) => s._id === serviceId);
      const res = await api.post('/reviews', {
        customerName,
        area,
        service: serviceId || null,
        serviceName: selectedService?.name || '',
        bookingId,
        rating,
        comment,
      });
      showToast(res.data?.message || 'মতামত সফলভাবে জমা হয়েছে।', 'success');
      setCustomerName('');
      setComment('');
      setBookingId('');
      onClose();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 border border-[#ECE6E0] shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close review modal"
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-[#FFF4EC] text-[#5A6470]"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-heading text-2xl font-bold text-[#15181E] mb-1">আপনার সত্য অভিজ্ঞতা জানান</h3>
        <p className="text-sm text-[#5A6470] mb-5">
          আমরা কোনো ভুয়া রিভিউ প্রকাশ করি না। আপনার মতামত অ্যাডমিন যাচাইয়ের পর ওয়েবসাইটে যুক্ত হবে।
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1">আপনার নাম *</label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="আপনার পূর্ণ নাম"
              className="w-full h-11 px-3.5 rounded-xl border border-[#ECE6E0] focus:border-[#5B14E8] outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold mb-1">এলাকা</label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full h-11 px-3 rounded-xl border border-[#ECE6E0] bg-white"
              >
                {settings.serviceAreas.map((a) => (
                  <option key={a.slug} value={a.name}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">গৃহীত সার্ভিস (ঐচ্ছিক)</label>
              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="w-full h-11 px-3 rounded-xl border border-[#ECE6E0] bg-white"
              >
                <option value="">নির্বাচন করুন</option>
                {services.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold mb-1">রেটিং *</label>
              <div className="flex items-center gap-1.5 h-11">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setRating(num)}
                    className="p-1.5 rounded-lg hover:bg-[#FFF4EC]"
                    aria-label={`${num} star`}
                  >
                    <Star
                      className={`w-6 h-6 ${
                        num <= rating ? 'fill-[#5B14E8] text-[#5B14E8]' : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">বুকিং আইডি (ঐচ্ছিক)</label>
              <input
                type="text"
                value={bookingId}
                onChange={(e) => setBookingId(e.target.value)}
                placeholder="RS-B-1024"
                className="w-full h-11 px-3.5 rounded-xl border border-[#ECE6E0]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">আপনার মতামত *</label>
            <textarea
              required
              rows={3}
              minLength={6}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="সার্ভিস ও টেকনিশিয়ানের কাজ কেমন ছিল লিখুন..."
              className="w-full p-3.5 rounded-xl border border-[#ECE6E0] focus:border-[#5B14E8] outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-outline">
              বাতিল
            </button>
            <button type="submit" disabled={submitting} className="btn-primary">
              {submitting ? 'জমা হচ্ছে...' : 'মতামত পাঠান'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
