import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { api, getApiErrorMessage } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import type { TechnicianApplication } from '../../types';
import { EmptyState, LoadingState, PageMeta } from '../../components/common/UiStates';

export const AdminApplicationsPage: React.FC = () => {
  const { showToast } = useToast();
  const [applications, setApplications] = useState<TechnicianApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [notesMap, setNotesMap] = useState<Record<string, string>>({});

  const loadApplications = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/applications');
      const rows: TechnicianApplication[] = res.data?.data || [];
      setApplications(rows);
      const map: Record<string, string> = {};
      rows.forEach((r) => {
        map[r._id] = r.adminNotes || '';
      });
      setNotesMap(map);
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const handleDecision = async (id: string, status: 'Approved' | 'Rejected') => {
    try {
      await api.patch(`/applications/${id}`, {
        status,
        adminNotes: notesMap[id] || '',
      });
      showToast(`আবেদনটি ${status} করা হয়েছে।`, 'success');
      loadApplications();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  };

  return (
    <div className="space-y-6">
      <PageMeta title="কর্মী আবেদন | Rabbit Service Admin" description="টেকনিশিয়ান আবেদন পর্যালোচনা।" />

      <h2 className="font-heading font-bold text-2xl text-[#15181E]">টেকনিশিয়ান আবেদনসমূহ</h2>

      {loading ? (
        <LoadingState />
      ) : applications.length === 0 ? (
        <EmptyState title="কোনো টেকনিশিয়ান আবেদন নেই" subtitle="About Us পেজ থেকে আবেদন জমা দিলে এখানে দেখাবে।" />
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div key={app._id} className="bg-white rounded-2xl border border-[#ECE6E0] p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-heading font-bold text-lg text-[#15181E]">{app.name}</h3>
                  <p className="text-sm text-[#5A6470]">
                    ফোন: <strong>{app.phone}</strong> · অভিজ্ঞতা: <strong>{app.experience}</strong> · এলাকা:{' '}
                    <strong>{app.preferredServiceArea}</strong>
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {app.skills.map((sk) => (
                      <span key={sk} className="px-2.5 py-0.5 rounded-full bg-[#FFE7DC] text-[#FF5A1F] text-xs font-semibold">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    app.status === 'Approved'
                      ? 'bg-[#E3F6EA] text-[#11603A]'
                      : app.status === 'Rejected'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-[#FFF4EC] text-[#FF5A1F]'
                  }`}
                >
                  {app.status}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-[#ECE6E0]">
                <input
                  type="text"
                  value={notesMap[app._id] || ''}
                  onChange={(e) => setNotesMap((prev) => ({ ...prev, [app._id]: e.target.value }))}
                  placeholder="অ্যাডমিন নোট লিখুন..."
                  className="flex-1 h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleDecision(app._id, 'Approved')}
                    className="btn-teal text-xs min-h-[40px]"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Approve</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDecision(app._id, 'Rejected')}
                    className="btn-outline text-xs text-red-600 border-red-200 min-h-[40px]"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
