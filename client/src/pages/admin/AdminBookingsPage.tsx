import React, { useCallback, useEffect, useState } from 'react';
import { Search, Download, Eye, X, ShieldCheck, UserCheck } from 'lucide-react';
import { api, getApiErrorMessage, getMediaUrl } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import type { Booking, BookingStatus, Technician } from '../../types';
import { LoadingState, PageMeta } from '../../components/common/UiStates';

const STATUS_OPTIONS: BookingStatus[] = [
  'Booking Received',
  'Technician Assigned',
  'Technician on the Way',
  'Service Completed',
  'Cancelled',
];

export const AdminBookingsPage: React.FC = () => {
  const { showToast } = useToast();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Drawer state
  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);
  const [selectedTechId, setSelectedTechId] = useState('');
  const [newStatus, setNewStatus] = useState<BookingStatus>('Booking Received');
  const [adminNotes, setAdminNotes] = useState('');
  const [finalPrice, setFinalPrice] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const [bRes, tRes] = await Promise.all([
        api.get('/bookings', {
          params: {
            search: search || undefined,
            status: statusFilter || undefined,
            dateFrom: dateFrom || undefined,
            dateTo: dateTo || undefined,
            limit: 50,
          },
        }),
        api.get('/technicians'),
      ]);
      setBookings(bRes.data?.data || []);
      setTechnicians(tRes.data?.data || []);
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, dateFrom, dateTo, showToast]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const openDrawer = (b: Booking) => {
    setActiveBooking(b);
    setSelectedTechId(b.technician?._id || '');
    setNewStatus(b.status);
    setAdminNotes(b.adminNotes || '');
    setFinalPrice(b.finalPrice !== null && b.finalPrice !== undefined ? String(b.finalPrice) : '');
  };

  const handleAssignTechnician = async () => {
    if (!activeBooking || !selectedTechId) {
      showToast('টেকনিশিয়ান নির্বাচন করুন।', 'error');
      return;
    }
    setSaving(true);
    try {
      const res = await api.patch(`/bookings/${activeBooking._id}/assign-technician`, {
        technicianId: selectedTechId,
        adminNotes,
      });
      showToast(res.data?.message || 'টেকনিশিয়ান নির্ধারিত হয়েছে।', 'success');
      setActiveBooking(res.data?.data);
      setNewStatus(res.data?.data?.status);
      fetchBookings();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateStatus = async () => {
    if (!activeBooking) return;
    setSaving(true);
    try {
      const res = await api.patch(`/bookings/${activeBooking._id}/status`, {
        status: newStatus,
        adminNotes,
        finalPrice: finalPrice !== '' ? Number(finalPrice) : null,
      });
      showToast(res.data?.message || 'বুকিং আপডেট হয়েছে।', 'success');
      setActiveBooking(res.data?.data);
      fetchBookings();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleExportCsv = () => {
    const headers = ['Booking ID', 'Customer', 'Phone', 'Property Type', 'Service', 'Area', 'Status', 'Created At'];
    const escape = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = bookings.map((b) =>
      [
        b.bookingId,
        b.customerName,
        b.phone,
        b.propertyType,
        b.service?.nameEn || b.service?.name || '',
        b.area,
        b.status,
        new Date(b.createdAt).toISOString(),
      ]
        .map(escape)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rabbit-bookings-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const isCompatibleTech = (tech: Technician, booking: Booking) => {
    if (tech.availabilityStatus === 'On Leave') return false;
    const catId = typeof booking.serviceCategory === 'string' ? booking.serviceCategory : booking.serviceCategory?._id;
    const catMatch = (tech.serviceCategories || []).some((c) =>
      typeof c === 'string' ? c === catId : c._id === catId
    );
    const svcSkills = booking.service?.skillTags || [];
    const skillMatch = svcSkills.length === 0 || tech.skills.some((sk) => svcSkills.includes(sk));
    return catMatch || skillMatch;
  };

  return (
    <div className="space-y-6">
      <PageMeta title="বুকিং ম্যানেজমেন্ট | Rabbit Service Admin" description="বুকিং পরিচালনা করুন।" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-heading font-bold text-2xl text-[#15181E]">বুকিং ম্যানেজমেন্ট</h2>
        <button type="button" onClick={handleExportCsv} className="btn-teal text-sm">
          <Download className="w-4 h-4" />
          <span>CSV এক্সপোর্ট</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-[#ECE6E0] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#5A6470] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="আইডি, নাম, ফোন বা এলাকা..."
            className="w-full h-10 pl-9 pr-3 rounded-xl border border-[#ECE6E0] text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 px-3 rounded-xl border border-[#ECE6E0] bg-white text-sm"
        >
          <option value="">সকল স্ট্যাটাস</option>
          {STATUS_OPTIONS.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          className="h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
          aria-label="Date from"
        />
        <input
          type="date"
          value={dateTo}
          onChange={(e) => setDateTo(e.target.value)}
          className="h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
          aria-label="Date to"
        />
      </div>

      {loading ? (
        <LoadingState />
      ) : (
        <div className="bg-white rounded-2xl border border-[#ECE6E0] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FFF4EC] text-xs font-bold">
              <tr>
                <th className="py-3 px-4">বুকিং আইডি</th>
                <th className="py-3 px-4">গ্রাহক ও ফোন</th>
                <th className="py-3 px-4">সার্ভিস ও প্রপার্টি</th>
                <th className="py-3 px-4">টেকনিশিয়ান</th>
                <th className="py-3 px-4">স্ট্যাটাস</th>
                <th className="py-3 px-4 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE6E0]">
              {bookings.map((b) => (
                <tr key={b._id} className="hover:bg-[#FFF4EC]/40">
                  <td className="py-3 px-4 font-mono font-bold text-xs">{b.bookingId}</td>
                  <td className="py-3 px-4">
                    <p className="font-semibold">{b.customerName}</p>
                    <p className="text-xs text-[#5A6470]">{b.phone} · {b.area}</p>
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-medium">{b.service?.name}</p>
                    <p className="text-xs text-[#5A6470]">{b.propertyType}</p>
                  </td>
                  <td className="py-3 px-4 text-xs">
                    {b.technician ? `${b.technician.name} (${b.technician.technicianId})` : 'নির্ধারিত নয়'}
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-[#DFF1F5] text-[#0F1448] text-[11px] font-bold">
                      {b.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => openDrawer(b)}
                      className="btn-outline text-xs min-h-[36px] px-3"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>বিস্তারিত</span>
                    </button>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-[#5A6470]">
                    কোনো বুকিং পাওয়া যায়নি।
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Booking Details Drawer */}
      {activeBooking && (
        <div className="fixed inset-0 z-[80] flex justify-end bg-black/50">
          <div className="w-full max-w-xl bg-white h-full overflow-y-auto p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#ECE6E0]">
              <div>
                <p className="text-xs font-mono font-bold text-[#5B14E8]">{activeBooking.bookingId}</p>
                <h3 className="font-heading font-bold text-xl">{activeBooking.service?.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveBooking(null)}
                className="p-2 rounded-lg hover:bg-[#FFF4EC]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#FFF4EC] rounded-2xl p-4 text-sm space-y-1.5">
              <p><strong>গ্রাহক:</strong> {activeBooking.customerName} ({activeBooking.phone})</p>
              <p><strong>প্রপার্টি:</strong> {activeBooking.propertyType}</p>
              <p><strong>ঠিকানা:</strong> {activeBooking.area} — {activeBooking.fullAddress}</p>
              <p><strong>সময়:</strong> {activeBooking.preferredTime}</p>
              <p><strong>সমস্যার বিবরণ:</strong> {activeBooking.problemDescription}</p>
            </div>

            {activeBooking.uploadedImages?.length > 0 && (
              <div>
                <p className="text-sm font-bold mb-2">আপলোডকৃত ছবি</p>
                <div className="grid grid-cols-2 gap-3">
                  {activeBooking.uploadedImages.map((img) => (
                    <a key={img} href={getMediaUrl(img)} target="_blank" rel="noreferrer">
                      <img
                        src={getMediaUrl(img)}
                        alt="Booking attachment"
                        className="w-full h-32 object-cover rounded-xl border border-[#ECE6E0]"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* 5-Day Warranty Status */}
            <div className="p-4 rounded-2xl bg-[#DFF1F5] text-[#0F1448] text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-sm">
                <ShieldCheck className="w-4 h-4" />
                <span>৫ দিনের সার্ভিস গ্যারান্টি</span>
              </div>
              <p>{activeBooking.warrantyStatus?.label}</p>
              {activeBooking.warrantyEnd && (
                <p>মেয়াদ শেষ: {new Date(activeBooking.warrantyEnd).toLocaleString('bn-BD')}</p>
              )}
            </div>

            {/* Assign Technician */}
            <div className="p-4 rounded-2xl border border-[#ECE6E0] space-y-3">
              <label className="block text-sm font-bold">টেকনিশিয়ান নির্ধারণ করুন (দক্ষতা ও প্রাপ্যতা অনুযায়ী)</label>
              <select
                value={selectedTechId}
                onChange={(e) => setSelectedTechId(e.target.value)}
                className="w-full h-11 px-3 rounded-xl border border-[#ECE6E0] bg-white text-sm"
              >
                <option value="">টেকনিশিয়ান বেছে নিন</option>
                {technicians.map((t) => {
                  const ok = isCompatibleTech(t, activeBooking);
                  return (
                    <option key={t._id} value={t._id} disabled={!ok}>
                      {t.technicianId} — {t.name} ({t.availabilityStatus}) {ok ? '✓' : '— অসমঞ্জস/ছুটিতে'}
                    </option>
                  );
                })}
              </select>
              <button type="button" disabled={saving} onClick={handleAssignTechnician} className="btn-teal w-full text-sm">
                <UserCheck className="w-4 h-4" />
                <span>টেকনিশিয়ান অ্যাসাইন করুন</span>
              </button>
            </div>

            {/* Update Status & Notes */}
            <div className="p-4 rounded-2xl border border-[#ECE6E0] space-y-3">
              <div>
                <label className="block text-sm font-bold mb-1">বুকিং স্ট্যাটাস</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as BookingStatus)}
                  className="w-full h-11 px-3 rounded-xl border border-[#ECE6E0] bg-white text-sm"
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">চূড়ান্ত বিল (৳, ঐচ্ছিক)</label>
                <input
                  type="number"
                  min={0}
                  value={finalPrice}
                  onChange={(e) => setFinalPrice(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl border border-[#ECE6E0] text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">অভ্যন্তরীণ অ্যাডমিন নোট</label>
                <textarea
                  rows={2}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#ECE6E0] text-sm"
                />
              </div>
              <button type="button" disabled={saving} onClick={handleUpdateStatus} className="btn-primary w-full text-sm">
                স্ট্যাটাস ও নোট সেভ করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
