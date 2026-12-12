import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Upload,
  Copy,
  Check,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Search,
} from 'lucide-react';
import { api, getApiErrorMessage } from '../services/api';
import { useSiteData } from '../context/SettingsContext';
import { useToast } from '../context/ToastContext';
import type { Booking, PropertyType } from '../types';
import { PageMeta, ServiceIcon } from '../components/common/UiStates';

export const ContactBookingPage: React.FC = () => {
  const { settings, categories, services } = useSiteData();
  const { showToast } = useToast();
  const [searchParams] = useSearchParams();

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1: Service selection
  const [propertyType, setPropertyType] = useState<PropertyType>(
    (searchParams.get('propertyType') as PropertyType) || 'Residential'
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState(searchParams.get('category') || '');
  const [selectedServiceId, setSelectedServiceId] = useState(searchParams.get('service') || '');

  // Step 2: Property info
  const [area, setArea] = useState(searchParams.get('area') || '');
  const [fullAddress, setFullAddress] = useState('');
  const [preferredTime, setPreferredTime] = useState<'এখনই' | 'আজ পরে' | 'আগামীকাল'>('এখনই');
  const [problemDescription, setProblemDescription] = useState(
    searchParams.get('technician')
      ? `পছন্দের টেকনিশিয়ান আইডি: ${searchParams.get('technician')} — `
      : ''
  );
  const [images, setImages] = useState<File[]>([]);

  // Step 3: Customer info
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Success state
  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);
  const [copied, setCopied] = useState(false);
  const [idempotencyKey] = useState(() => `web-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);

  useEffect(() => {
    if (selectedServiceId && services.length > 0) {
      const found = services.find((s) => s._id === selectedServiceId);
      if (found) {
        const catId = typeof found.category === 'string' ? found.category : found.category._id;
        setSelectedCategoryId(catId);
      }
    } else if (!selectedCategoryId && categories.length > 0) {
      setSelectedCategoryId(categories[0]._id);
    }
  }, [selectedServiceId, services, categories, selectedCategoryId]);

  useEffect(() => {
    if (!area && settings.serviceAreas.length > 0) {
      setArea(settings.serviceAreas[0].name);
    }
  }, [area, settings.serviceAreas]);

  const filteredServices = useMemo(() => {
    return services.filter((s) => {
      const catId = typeof s.category === 'string' ? s.category : s.category._id;
      const matchesCat = !selectedCategoryId || catId === selectedCategoryId;
      const matchesProp = s.propertyTypes.includes(propertyType);
      return matchesCat && matchesProp;
    });
  }, [services, selectedCategoryId, propertyType]);

  const selectedService = services.find((s) => s._id === selectedServiceId);
  const selectedCategory = categories.find((c) => c._id === selectedCategoryId);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 4);
    setImages(files);
  };

  const validatePhone = (val: string) => {
    if (!/^01[3-9]\d{8}$/.test(val.trim())) {
      setPhoneError('সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন (01 দিয়ে শুরু, যেমন: 01712345678)।');
      return false;
    }
    setPhoneError('');
    return true;
  };

  const handleNextStep1 = () => {
    if (!selectedCategoryId || !selectedServiceId) {
      showToast('অনুগ্রহ করে সার্ভিস ক্যাটাগরি এবং নির্দিষ্ট সার্ভিস নির্বাচন করুন।', 'error');
      return;
    }
    setStep(2);
  };

  const handleNextStep2 = () => {
    if (!area.trim() || fullAddress.trim().length < 5 || problemDescription.trim().length < 5) {
      showToast('অনুগ্রহ করে এলাকা, পূর্ণ ঠিকানা (কমপক্ষে ৫ অক্ষর) এবং সমস্যার বিবরণ লিখুন।', 'error');
      return;
    }
    setStep(3);
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      showToast('আপনার পূর্ণ নাম লিখুন।', 'error');
      return;
    }
    if (!validatePhone(phone)) return;

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('customerName', customerName.trim());
      formData.append('phone', phone.trim());
      formData.append('propertyType', propertyType);
      formData.append('serviceCategory', selectedCategoryId);
      formData.append('service', selectedServiceId);
      formData.append('area', area);
      formData.append('fullAddress', fullAddress.trim());
      formData.append('preferredTime', preferredTime);
      formData.append('problemDescription', problemDescription.trim());
      formData.append('idempotencyKey', idempotencyKey);
      if (selectedService) {
        formData.append('estimatedPrice', String(selectedService.startingPrice));
      }
      images.forEach((file) => formData.append('images', file));

      const res = await api.post('/bookings', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setCreatedBooking(res.data?.data);
      showToast(res.data?.message || 'বুকিং সফলভাবে সম্পন্ন হয়েছে!', 'success');
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBookingId = () => {
    if (!createdBooking) return;
    navigator.clipboard.writeText(createdBooking.bookingId);
    setCopied(true);
    showToast(`বুকিং আইডি (${createdBooking.bookingId}) কপি হয়েছে।`, 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const cleanPhone = (settings.phone || '01712345678').replace(/[^\d+]/g, '');

  return (
    <div className="bg-[#FFF4EC]/50 py-12 pb-20">
      <PageMeta
        title="সার্ভিস বুকিং ও যোগাযোগ | Rabbit Service"
        description="তিনটি সহজ ধাপে Rabbit Service-এ হোম, অফিস বা কনস্ট্রাকশন প্রপার্টি সার্ভিস বুক করুন।"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold text-[#5B14E8] mb-1">যোগাযোগ ও অনলাইন বুকিং</p>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#15181E]">
            তিন ধাপে আপনার সার্ভিস বুক করুন
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 3-Step Booking Form or Success Card */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-[#ECE6E0] p-6 sm:p-8 shadow-sm">
            {createdBooking ? (
              <div className="text-center py-4 space-y-5">
                <div className="w-16 h-16 rounded-full bg-[#E3F6EA] text-[#11603A] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#11603A]">বুকিং নিশ্চিত হয়েছে!</p>
                  <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#15181E] mt-1">
                    বুকিং আইডি: <span className="text-[#5B14E8]">{createdBooking.bookingId}</span>
                  </h2>
                  <p className="text-sm text-[#5A6470] mt-2 max-w-lg mx-auto">
                    আমাদের কোঅর্ডিনেটর টিম শীঘ্রই আপনার দেওয়া নম্বরে ({createdBooking.phone}) কল করে সময় ও
                    টেকনিশিয়ান নিশ্চিত করবে। বুকিং আইডিটি সংরক্ষণ করুন।
                  </p>
                </div>

                <div className="max-w-md mx-auto bg-[#FFF4EC] rounded-2xl p-4 border border-[#ECE6E0] text-left text-sm space-y-1.5">
                  <p>
                    <strong>সার্ভিস:</strong> {createdBooking.service?.name}
                  </p>
                  <p>
                    <strong>প্রপার্টি:</strong> {createdBooking.propertyType}
                  </p>
                  <p>
                    <strong>এলাকা:</strong> {createdBooking.area}
                  </p>
                  <p>
                    <strong>পছন্দের সময়:</strong> {createdBooking.preferredTime}
                  </p>
                  <p className="text-[#0F1448] font-semibold pt-1">
                    কাজ শেষ হওয়ার পর {createdBooking.warrantyDays} দিনের ফ্রি সার্ভিস গ্যারান্টি সক্রিয় হবে।
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button type="button" onClick={handleCopyBookingId} className="btn-outline">
                    {copied ? <Check className="w-4 h-4 text-[#11603A]" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'কপি হয়েছে' : 'আইডি কপি করুন'}</span>
                  </button>
                  <Link
                    to={`/track-booking?bookingId=${createdBooking.bookingId}&phone=${createdBooking.phone}`}
                    className="btn-primary"
                  >
                    <Search className="w-4 h-4" />
                    <span>বুকিং ট্র্যাক করুন</span>
                  </Link>
                </div>
              </div>
            ) : (
              <>
                {/* Stepper Header */}
                <div className="grid grid-cols-3 gap-2 mb-8 pb-5 border-b border-[#ECE6E0]">
                  {[
                    { num: 1, title: 'সার্ভিস নির্বাচন' },
                    { num: 2, title: 'প্রপার্টি তথ্য' },
                    { num: 3, title: 'গ্রাহকের তথ্য' },
                  ].map((s) => (
                    <div key={s.num} className="flex items-center gap-2.5">
                      <span
                        className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                          step >= s.num ? 'bg-[#5B14E8] text-white' : 'bg-[#FFF4EC] text-[#5A6470]'
                        }`}
                      >
                        {s.num}
                      </span>
                      <span
                        className={`text-xs sm:text-sm font-bold ${
                          step >= s.num ? 'text-[#15181E]' : 'text-[#5A6470]'
                        }`}
                      >
                        {s.title}
                      </span>
                    </div>
                  ))}
                </div>

                {/* STEP 1: Select Service */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold mb-2">১. প্রপার্টির ধরন নির্বাচন করুন *</label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {(['Residential', 'Commercial', 'New Construction'] as const).map((pt) => (
                          <button
                            key={pt}
                            type="button"
                            onClick={() => {
                              setPropertyType(pt);
                              setSelectedServiceId('');
                            }}
                            className={`p-3.5 rounded-xl border text-left text-sm font-bold cursor-pointer transition-colors ${
                              propertyType === pt
                                ? 'bg-[#0F1448] text-white border-[#0F1448]'
                                : 'bg-white text-[#15181E] border-[#ECE6E0] hover:border-[#0F1448]'
                            }`}
                          >
                            {pt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2">২. সার্ভিস ক্যাটাগরি *</label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {categories.map((cat) => (
                          <button
                            key={cat._id}
                            type="button"
                            onClick={() => {
                              setSelectedCategoryId(cat._id);
                              setSelectedServiceId('');
                            }}
                            className={`p-3.5 rounded-xl border text-left cursor-pointer transition-colors ${
                              selectedCategoryId === cat._id
                                ? 'bg-[#FFE7DC] border-[#5B14E8] text-[#15181E]'
                                : 'bg-white border-[#ECE6E0] hover:border-[#5B14E8]/50'
                            }`}
                          >
                            <p className="text-[11px] font-bold text-[#5B14E8]">CAT {cat.categoryNumber}</p>
                            <p className="font-heading font-bold text-sm">{cat.name}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2">
                        ৩. নির্দিষ্ট সার্ভিস নির্বাচন করুন * ({filteredServices.length}টি)
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                        {filteredServices.map((svc) => {
                          const active = selectedServiceId === svc._id;
                          return (
                            <button
                              key={svc._id}
                              type="button"
                              onClick={() => setSelectedServiceId(svc._id)}
                              className={`p-3.5 rounded-xl border text-left flex items-start gap-3 cursor-pointer transition-all ${
                                active
                                  ? 'border-[#5B14E8] bg-[#FFF4EC] shadow-sm'
                                  : 'border-[#ECE6E0] bg-white hover:border-[#5B14E8]/40'
                              }`}
                            >
                              <span
                                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                                  active ? 'bg-[#5B14E8] text-white' : 'bg-[#FFE7DC] text-[#5B14E8]'
                                }`}
                              >
                                <ServiceIcon name={svc.icon} className="w-4 h-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="font-semibold text-sm text-[#15181E] leading-snug">{svc.name}</p>
                                <p className="text-xs text-[#5B14E8] font-bold mt-0.5">
                                  শুরু ৳{svc.startingPrice.toLocaleString('bn-BD')} (ডেমো)
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button type="button" onClick={handleNextStep1} className="btn-primary">
                        <span>পরবর্তী ধাপ</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: Property Info */}
                {step === 2 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold mb-1">সেবা এলাকা *</label>
                        <select
                          value={area}
                          onChange={(e) => setArea(e.target.value)}
                          className="w-full h-11 px-3.5 rounded-xl border border-[#ECE6E0] bg-white"
                        >
                          {settings.serviceAreas.map((a) => (
                            <option key={a.slug} value={a.name}>
                              {a.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-bold mb-1">পছন্দের সময় *</label>
                        <div className="grid grid-cols-3 gap-2">
                          {(['এখনই', 'আজ পরে', 'আগামীকাল'] as const).map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setPreferredTime(t)}
                              className={`h-11 rounded-xl border text-xs font-bold cursor-pointer ${
                                preferredTime === t
                                  ? 'bg-[#5B14E8] text-white border-[#5B14E8]'
                                  : 'bg-white text-[#15181E] border-[#ECE6E0]'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-1">পূর্ণ ঠিকানা *</label>
                      <input
                        type="text"
                        required
                        value={fullAddress}
                        onChange={(e) => setFullAddress(e.target.value)}
                        placeholder="বাসা/ফ্ল্যাট নং, রোড নং, ব্লক/সেক্টর"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#ECE6E0]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-1">সমস্যার বিবরণ *</label>
                      <textarea
                        rows={3}
                        required
                        value={problemDescription}
                        onChange={(e) => setProblemDescription(e.target.value)}
                        placeholder="সমস্যা বা কাজের বিস্তারিত লিখুন..."
                        className="w-full p-3.5 rounded-xl border border-[#ECE6E0]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-1">
                        সমস্যার ছবি আপলোড (ঐচ্ছিক, সর্বোচ্চ ৪টি, JPG/PNG/WEBP)
                      </label>
                      <label className="flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed border-[#ECE6E0] hover:border-[#5B14E8] cursor-pointer text-sm text-[#5A6470]">
                        <Upload className="w-4 h-4 text-[#5B14E8]" />
                        <span>
                          {images.length > 0
                            ? `${images.length}টি ছবি নির্বাচিত হয়েছে`
                            : 'ছবি নির্বাচন করতে ক্লিক করুন'}
                        </span>
                        <input
                          type="file"
                          multiple
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleImageChange}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="flex justify-between pt-3">
                      <button type="button" onClick={() => setStep(1)} className="btn-outline">
                        <ArrowLeft className="w-4 h-4" />
                        <span>আগের ধাপ</span>
                      </button>
                      <button type="button" onClick={handleNextStep2} className="btn-primary">
                        <span>পরবর্তী ধাপ</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: Customer Info + Summary */}
                {step === 3 && (
                  <form onSubmit={handleConfirmBooking} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold mb-1">আপনার নাম *</label>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="আপনার পূর্ণ নাম"
                          className="w-full h-11 px-3.5 rounded-xl border border-[#ECE6E0]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-1">মোবাইল নম্বর (১১ ডিজিট) *</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (phoneError) validatePhone(e.target.value);
                          }}
                          placeholder="01XXXXXXXXX"
                          className={`w-full h-11 px-3.5 rounded-xl border ${
                            phoneError ? 'border-red-500' : 'border-[#ECE6E0]'
                          }`}
                        />
                        {phoneError && <p className="text-xs text-red-600 mt-1">{phoneError}</p>}
                      </div>
                    </div>

                    {/* Complete Booking Summary */}
                    <div className="bg-[#FFF4EC] rounded-2xl p-5 border border-[#ECE6E0] space-y-2 text-sm">
                      <h3 className="font-heading font-bold text-lg text-[#15181E] mb-2">
                        বুকিং সারাংশ (নিশ্চিত করার আগে যাচাই করুন)
                      </h3>
                      <p><strong>প্রপার্টির ধরন:</strong> {propertyType}</p>
                      <p><strong>ক্যাটাগরি:</strong> {selectedCategory?.name}</p>
                      <p><strong>সার্ভিস:</strong> {selectedService?.name}</p>
                      <p><strong>এলাকা ও ঠিকানা:</strong> {area} — {fullAddress}</p>
                      <p><strong>পছন্দের সময়:</strong> {preferredTime}</p>
                      <p>
                        <strong>শুরুর সম্ভাব্য দাম (ডেমো):</strong>{' '}
                        <span className="text-[#5B14E8] font-bold">
                          ৳{(selectedService?.startingPrice || 0).toLocaleString('bn-BD')} থেকে
                        </span>
                      </p>
                    </div>

                    <div className="flex justify-between pt-2">
                      <button type="button" onClick={() => setStep(2)} className="btn-outline">
                        <ArrowLeft className="w-4 h-4" />
                        <span>আগের ধাপ</span>
                      </button>
                      <button type="submit" disabled={submitting} className="btn-primary">
                        <span>{submitting ? 'বুকিং সম্পন্ন হচ্ছে...' : 'বুকিং নিশ্চিত করুন'}</span>
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>

          {/* Right: Direct Contact Info */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-white rounded-3xl border border-[#ECE6E0] p-6 space-y-4">
              <h2 className="font-heading font-bold text-xl text-[#15181E]">সরাসরি যোগাযোগ করুন</h2>
              <div className="space-y-3 text-sm text-[#5A6470]">
                <a href={`tel:${cleanPhone}`} className="flex items-center gap-3 text-[#15181E] hover:text-[#5B14E8]">
                  <span className="w-10 h-10 rounded-xl bg-[#FFE7DC] text-[#5B14E8] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#5A6470]">হটলাইন নম্বর</p>
                    <p className="font-bold">{settings.phone}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-3 text-[#15181E] hover:text-[#5B14E8]"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#DFF1F5] text-[#0F1448] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#5A6470]">ইমেইল</p>
                    <p className="font-bold">{settings.email}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#FFF4EC] text-[#5B14E8] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#5A6470]">অফিস ঠিকানা</p>
                    <p className="font-semibold text-[#15181E]">{settings.officeAddress}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#FFF4EC] text-[#0F1448] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#5A6470]">সেবার সময়</p>
                    <p className="font-semibold text-[#15181E]">{settings.businessHours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#0F1448] text-white rounded-3xl p-6 space-y-2">
              <div className="flex items-center gap-2 text-[#5B14E8] font-bold text-sm">
                <ShieldCheck className="w-5 h-5" />
                <span>৫ দিনের ফ্রি সার্ভিস গ্যারান্টি</span>
              </div>
              <p className="text-xs text-[#DFF1F5] leading-relaxed">
                {settings.warrantySettings.summary}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
