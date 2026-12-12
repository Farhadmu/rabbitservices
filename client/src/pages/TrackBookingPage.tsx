import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, CheckCircle2, Clock, Wrench, ShieldCheck, Truck } from 'lucide-react';
import { api, getApiErrorMessage } from '../services/api';
import { useToast } from '../context/ToastContext';
import type { Booking, BookingStatus, WarrantyStatus } from '../types';
import { PageMeta } from '../components/common/UiStates';

const STEPS: { status: BookingStatus; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { status: 'Booking Received', label: 'Booking Received (বুকিং গৃহীত)', icon: Clock },
  { status: 'Technician Assigned', label: 'Technician Assigned (মিস্ত্রি নির্ধারিত)', icon: Wrench },
  { status: 'Technician on the Way', label: 'Technician on the Way (মিস্ত্রি পথে আছেন)', icon: Truck },
  { status: 'Service Completed', label: 'Service Completed (কাজ সম্পন্ন)', icon: CheckCircle2 },
];

export const TrackBookingPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();

  const [bookingId, setBookingId] = useState(searchParams.get('bookingId') || '');
  const [phone, setPhone] = useState(searchParams.get('phone') || '');
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [warrantyStatus, setWarrantyStatus] = useState<WarrantyStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  const performLookup = async (idVal: string, phoneVal: string) => {
    if (!idVal.trim() || !/^01[3-9]\d{8}$/.test(phoneVal.trim())) {
      setError('সঠিক বুকিং আইডি (যেমন: RS-B-1024) এবং ১১ সংখ্যার মোবাইল নম্বর দিন।');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/bookings/track', {
        params: { bookingId: idVal.trim().toUpperCase(), phone: phoneVal.trim() },
      });
      setBooking(res.data?.data?.booking || null);
      setWarrantyStatus(res.data?.data?.warrantyStatus || null);
    } catch (err) {
      setBooking(null);
      setWarrantyStatus(null);
      const msg = getApiErrorMessage(err, 'বুকিং খুঁজে পাওয়া যায়নি।');
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const qId = searchParams.get('bookingId');
    const qPhone = searchParams.get('phone');
    if (qId && qPhone) {
      performLookup(qId, qPhone);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performLookup(bookingId, phone);
  };

  const currentStepIdx = booking
    ? STEPS.findIndex((s) => s.status === booking.status)
    : -1;

  return (
    <div className="bg-[#FFF4EC]/40 py-12 pb-20 min-h-[75vh]">
      <PageMeta
        title="বুকিং ট্র্যাক করুন | Rabbit Service"
        description="আপনার বুকিং আইডি ও মোবাইল নম্বর দিয়ে সার্ভিসের সর্বশেষ অবস্থা ও ৫ দিনের গ্যারান্টি মেয়াদ জানুন।"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-bold text-[#FF5A1F] mb-1">সুরক্ষিত বুকিং ট্র্যাকিং</p>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#15181E] mb-2">
            আপনার সার্ভিসের সর্বশেষ অবস্থা জানুন
          </h1>
          <p className="text-sm text-[#5A6470]">
            গোপনীয়তা রক্ষার স্বার্থে বুকিং দেখতে বুকিং আইডি এবং বুকিংয়ে ব্যবহৃত মোবাইল নম্বর উভয়ই আবশ্যক।
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl border border-[#ECE6E0] p-6 sm:p-8 shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-4 items-end"
        >
          <div className="sm:col-span-5">
            <label className="block text-sm font-bold mb-1">বুকিং আইডি *</label>
            <input
              type="text"
              required
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value.toUpperCase())}
              placeholder="যেমন: RS-B-1024"
              className="w-full h-11 px-3.5 rounded-xl border border-[#ECE6E0] uppercase font-mono"
            />
          </div>
          <div className="sm:col-span-5">
            <label className="block text-sm font-bold mb-1">মোবাইল নম্বর *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01XXXXXXXXX"
              className="w-full h-11 px-3.5 rounded-xl border border-[#ECE6E0]"
            />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={loading} className="btn-primary w-full">
              <Search className="w-4 h-4" />
              <span>{loading ? '...' : 'খুঁজুন'}</span>
            </button>
          </div>
        </form>

        {error && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm text-center font-medium">
            {error}
          </div>
        )}

        {booking && (
          <div className="bg-white rounded-3xl border border-[#ECE6E0] p-6 sm:p-8 shadow-sm space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#ECE6E0]">
              <div>
                <p className="text-xs font-mono font-bold text-[#0F4C5C]">{booking.bookingId}</p>
                <h2 className="font-heading font-bold text-2xl text-[#15181E]">
                  {booking.service?.name}
                </h2>
                <p className="text-xs text-[#5A6470]">
                  প্রপার্টি: {booking.propertyType} · এলাকা: {booking.area}
                </p>
              </div>
              <span
                className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                  booking.status === 'Service Completed'
                    ? 'bg-[#E3F6EA] text-[#11603A]'
                    : booking.status === 'Cancelled'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-[#FFE7DC] text-[#FF5A1F]'
                }`}
              >
                {booking.status}
              </span>
            </div>

            {/* Progress Timeline */}
            {booking.status !== 'Cancelled' && (
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                {STEPS.map((st, idx) => {
                  const Icon = st.icon;
                  const done = currentStepIdx >= idx;
                  return (
                    <div
                      key={st.status}
                      className={`p-4 rounded-2xl border ${
                        done
                          ? 'bg-[#FFF4EC] border-[#FF5A1F]'
                          : 'bg-gray-50 border-[#ECE6E0] opacity-65'
                      }`}
                    >
                      <Icon
                        className={`w-6 h-6 mb-2 ${done ? 'text-[#FF5A1F]' : 'text-[#5A6470]'}`}
                      />
                      <p className="font-heading font-bold text-sm text-[#15181E]">{st.label}</p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Technician & 5-Day Warranty Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl border border-[#ECE6E0] space-y-2 text-sm">
                <h3 className="font-heading font-bold text-lg text-[#15181E]">টেকনিশিয়ান তথ্য</h3>
                {booking.technician ? (
                  <>
                    <p>
                      <strong>নাম:</strong> {booking.technician.name}
                    </p>
                    <p>
                      <strong>টেকনিশিয়ান আইডি:</strong>{' '}
                      <Link
                        to={`/team/${booking.technician.technicianId}`}
                        className="text-[#FF5A1F] font-bold hover:underline"
                      >
                        {booking.technician.technicianId}
                      </Link>
                    </p>
                  </>
                ) : (
                  <p className="text-[#5A6470]">এখনো টেকনিশিয়ান নির্ধারিত হয়নি।</p>
                )}
              </div>

              <div
                className={`p-5 rounded-2xl border space-y-2 text-sm ${
                  warrantyStatus?.isActive
                    ? 'bg-[#E3F6EA] border-[#11603A]/30'
                    : 'bg-[#DFF1F5]/50 border-[#0F4C5C]/20'
                }`}
              >
                <div className="flex items-center gap-2 font-heading font-bold text-lg text-[#15181E]">
                  <ShieldCheck className="w-5 h-5 text-[#11603A]" />
                  <span>৫ দিনের সার্ভিস গ্যারান্টি</span>
                </div>
                <p className="font-semibold text-[#11603A]">{warrantyStatus?.label}</p>
                {booking.completedAt && (
                  <p className="text-xs text-[#5A6470]">
                    কাজ সম্পন্ন: {new Date(booking.completedAt).toLocaleDateString('bn-BD')}
                  </p>
                )}
                {booking.warrantyEnd && (
                  <p className="text-xs text-[#5A6470]">
                    গ্যারান্টি মেয়াদ শেষ: {new Date(booking.warrantyEnd).toLocaleDateString('bn-BD')}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
