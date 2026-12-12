import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, Wrench, CheckCircle2, Users, ArrowRight } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
} from 'recharts';
import { api, getApiErrorMessage } from '../../services/api';
import type { AnalyticsData } from '../../types';
import { ErrorState, LoadingState, PageMeta } from '../../components/common/UiStates';

export const AdminDashboardPage: React.FC = () => {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAnalytics = () => {
    setLoading(true);
    setError(null);
    api
      .get('/admin/analytics')
      .then((res) => setData(res.data?.data || null))
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  if (loading) return <LoadingState label="ড্যাশবোর্ড অ্যানালিটিক্স লোড হচ্ছে..." />;
  if (error || !data) return <ErrorState message={error || 'ডেটা পাওয়া যায়নি।'} onRetry={loadAnalytics} />;

  const kpiCards = [
    {
      label: 'নতুন বুকিং (New Bookings)',
      value: data.kpis.newBookings,
      icon: ClipboardList,
      bg: 'bg-[#FFE7DC]',
      fg: 'text-[#5B14E8]',
    },
    {
      label: 'চলমান কাজ (Ongoing Bookings)',
      value: data.kpis.ongoingBookings,
      icon: Wrench,
      bg: 'bg-[#DFF1F5]',
      fg: 'text-[#0F1448]',
    },
    {
      label: 'সম্পন্ন কাজ (Completed)',
      value: data.kpis.completedBookings,
      icon: CheckCircle2,
      bg: 'bg-[#E3F6EA]',
      fg: 'text-[#11603A]',
    },
    {
      label: 'মোট টেকনিশিয়ান',
      value: data.kpis.totalTechnicians,
      icon: Users,
      bg: 'bg-[#FFF4EC]',
      fg: 'text-[#15181E]',
    },
  ];

  return (
    <div className="space-y-8">
      <PageMeta title="অ্যাডমিন ড্যাশবোর্ড | Rabbit Service" description="Rabbit Service রিয়েল-টাইম ড্যাশবোর্ড।" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#15181E]">ড্যাশবোর্ড ওভারভিউ</h2>
          <p className="text-sm text-[#5A6470]">MongoDB ডাটাবেস থেকে রিয়েল-টাইম বুকিং ও অপারেশন পরিসংখ্যান</p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          {data.kpis.pendingApplications > 0 && (
            <Link to="/admin/applications" className="px-3 py-1.5 rounded-full bg-[#FFE7DC] text-[#5B14E8] font-bold">
              {data.kpis.pendingApplications}টি কর্মী আবেদন পেন্ডিং
            </Link>
          )}
          {data.kpis.pendingReviews > 0 && (
            <Link to="/admin/reviews" className="px-3 py-1.5 rounded-full bg-[#DFF1F5] text-[#0F1448] font-bold">
              {data.kpis.pendingReviews}টি রিভিউ পেন্ডিং
            </Link>
          )}
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpiCards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="bg-white rounded-2xl border border-[#ECE6E0] p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#5A6470] font-medium mb-1">{c.label}</p>
                <p className="font-heading font-extrabold text-3xl text-[#15181E]">{c.value}</p>
              </div>
              <span className={`w-12 h-12 rounded-xl flex items-center justify-center ${c.bg} ${c.fg}`}>
                <Icon className="w-6 h-6" />
              </span>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-[#ECE6E0] p-5 sm:p-6">
          <h3 className="font-heading font-bold text-lg text-[#15181E] mb-4">গত ৭ দিনের বুকিং পরিসংখ্যান</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.last7Days}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ECE6E0" />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="bookings" stroke="#5B14E8" fill="#FFE7DC" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE6E0] p-5 sm:p-6">
          <h3 className="font-heading font-bold text-lg text-[#15181E] mb-4">সর্বাধিক চাহিদাসম্পন্ন ক্যাটাগরি</h3>
          {data.categoryDemand.length === 0 ? (
            <p className="text-sm text-[#5A6470] py-16 text-center">এখনো কোনো বুকিং ডেটা নেই।</p>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.categoryDemand}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE6E0" />
                  <XAxis dataKey="nameEn" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#0F1448" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Service Demand + Recent Bookings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white rounded-2xl border border-[#ECE6E0] p-5">
          <h3 className="font-heading font-bold text-lg text-[#15181E] mb-4">সার্ভিস চাহিদা</h3>
          {data.serviceDemand.length === 0 ? (
            <p className="text-sm text-[#5A6470]">এখনো পর্যাপ্ত ডেটা নেই।</p>
          ) : (
            <ul className="space-y-3">
              {data.serviceDemand.map((s) => (
                <li key={s._id || s.name} className="flex items-center justify-between text-sm pb-2 border-b border-[#ECE6E0] last:border-0">
                  <span className="truncate pr-2 font-medium">{s.name}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFE7DC] text-[#5B14E8] text-xs font-bold shrink-0">
                    {s.count}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#ECE6E0] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-bold text-lg text-[#15181E]">সাম্প্রতিক বুকিং</h3>
            <Link to="/admin/bookings" className="text-xs font-bold text-[#5B14E8] inline-flex items-center gap-1">
              সব দেখুন <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#FFF4EC] text-xs">
                <tr>
                  <th className="py-2.5 px-3">আইডি</th>
                  <th className="py-2.5 px-3">গ্রাহক</th>
                  <th className="py-2.5 px-3">সার্ভিস</th>
                  <th className="py-2.5 px-3">এলাকা</th>
                  <th className="py-2.5 px-3">স্ট্যাটাস</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE6E0]">
                {data.recentBookings.map((b) => (
                  <tr key={b._id}>
                    <td className="py-2.5 px-3 font-mono text-xs font-bold">{b.bookingId}</td>
                    <td className="py-2.5 px-3">{b.customerName}</td>
                    <td className="py-2.5 px-3 truncate max-w-[160px]">{b.service?.name}</td>
                    <td className="py-2.5 px-3">{b.area}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded-full bg-[#DFF1F5] text-[#0F1448] text-[11px] font-bold">
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {data.recentBookings.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-[#5A6470]">
                      এখনো কোনো বুকিং জমা হয়নি।
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
