import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, XCircle, Star } from 'lucide-react';
import { api, getApiErrorMessage } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import type { Review } from '../../types';
import { EmptyState, LoadingState, PageMeta } from '../../components/common/UiStates';

export const AdminReviewsPage: React.FC = () => {
  const { showToast } = useToast();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const loadReviews = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/reviews');
      setReviews(res.data?.data || []);
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  const handleApproval = async (id: string, approvalStatus: 'Approved' | 'Rejected') => {
    try {
      await api.patch(`/reviews/${id}/approval`, { approvalStatus });
      showToast(`রিভিউ ${approvalStatus} করা হয়েছে।`, 'success');
      loadReviews();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  };

  return (
    <div className="space-y-6">
      <PageMeta title="গ্রাহক মতামত | Rabbit Service Admin" description="গ্রাহক রিভিউ অনুমোদন।" />

      <div>
        <h2 className="font-heading font-bold text-2xl text-[#15181E]">গ্রাহক মতামত (Reviews)</h2>
        <p className="text-sm text-[#5A6470]">শুধুমাত্র Approved রিভিউগুলো পাবলিক ওয়েবসাইটে প্রদর্শিত হবে।</p>
      </div>

      {loading ? (
        <LoadingState />
      ) : reviews.length === 0 ? (
        <EmptyState title="কোনো গ্রাহক মতামত নেই" subtitle="গ্রাহক মতামত জমা দিলে এখানে অনুমোদনের জন্য দেখাবে।" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reviews.map((rev) => (
            <div key={rev._id} className="bg-white rounded-2xl border border-[#ECE6E0] p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < rev.rating ? 'fill-[#5B14E8] text-[#5B14E8]' : 'text-gray-200'}`}
                      />
                    ))}
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      rev.approvalStatus === 'Approved'
                        ? 'bg-[#E3F6EA] text-[#11603A]'
                        : rev.approvalStatus === 'Rejected'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-[#FFF4EC] text-[#5B14E8]'
                    }`}
                  >
                    {rev.approvalStatus}
                  </span>
                </div>
                <p className="text-sm text-[#15181E] mb-3">“{rev.comment}”</p>
                <p className="text-xs text-[#5A6470]">
                  <strong>{rev.customerName}</strong> ({rev.area}) {rev.serviceName ? `· ${rev.serviceName}` : ''}
                </p>
              </div>

              <div className="flex gap-2 pt-3 border-t border-[#ECE6E0]">
                <button
                  type="button"
                  onClick={() => handleApproval(rev._id, 'Approved')}
                  className="btn-teal text-xs flex-1 min-h-[38px]"
                >
                  <CheckCircle2 className="w-4 h-4" /> Approve
                </button>
                <button
                  type="button"
                  onClick={() => handleApproval(rev._id, 'Rejected')}
                  className="btn-outline text-xs text-red-600 border-red-200 flex-1 min-h-[38px]"
                >
                  <XCircle className="w-4 h-4" /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
