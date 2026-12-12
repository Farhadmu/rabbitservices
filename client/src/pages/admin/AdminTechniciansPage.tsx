import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { api, getApiErrorMessage } from '../../services/api';
import { useSiteData } from '../../context/SettingsContext';
import { useToast } from '../../context/ToastContext';
import type { Technician } from '../../types';
import { LoadingState, PageMeta } from '../../components/common/UiStates';

export const AdminTechniciansPage: React.FC = () => {
  const { categories } = useSiteData();
  const { showToast } = useToast();

  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTech, setEditingTech] = useState<Technician | null>(null);

  const [form, setForm] = useState({
    name: '',
    technicianId: '',
    phone: '',
    skillsText: '',
    serviceCategories: [] as string[],
    experience: '৫ বছর',
    serviceAreasText: 'রামপুরা, বাড্ডা',
    availabilityStatus: 'Active' as 'Active' | 'Busy' | 'On Leave',
    verificationStatus: 'Demo Profile' as 'Demo Profile' | 'Pending Verification' | 'Office Verified',
    completedJobs: 0,
    bio: '',
  });

  const loadTechnicians = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/technicians');
      setTechnicians(res.data?.data || []);
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadTechnicians();
  }, [loadTechnicians]);

  const openModal = (t?: Technician) => {
    if (t) {
      setEditingTech(t);
      setForm({
        name: t.name,
        technicianId: t.technicianId,
        phone: t.phone || '01700000100',
        skillsText: t.skills.join(', '),
        serviceCategories: (t.serviceCategories || []).map((c) => (typeof c === 'string' ? c : c._id)),
        experience: t.experience,
        serviceAreasText: t.serviceAreas.join(', '),
        availabilityStatus: t.availabilityStatus,
        verificationStatus: t.verificationStatus,
        completedJobs: t.completedJobs,
        bio: t.bio || '',
      });
    } else {
      setEditingTech(null);
      setForm({
        name: '',
        technicianId: `RS-${101 + technicians.length}`,
        phone: '',
        skillsText: 'ইলেকট্রিক্যাল, এসি সার্ভিস',
        serviceCategories: categories[0]?._id ? [categories[0]._id] : [],
        experience: '৫ বছর',
        serviceAreasText: 'রামপুরা, বাড্ডা',
        availabilityStatus: 'Active',
        verificationStatus: 'Pending Verification',
        completedJobs: 0,
        bio: '',
      });
    }
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      technicianId: form.technicianId.toUpperCase(),
      phone: form.phone,
      skills: form.skillsText.split(',').map((s) => s.trim()).filter(Boolean),
      serviceCategories: form.serviceCategories,
      experience: form.experience,
      serviceAreas: form.serviceAreasText.split(',').map((s) => s.trim()).filter(Boolean),
      availabilityStatus: form.availabilityStatus,
      verificationStatus: form.verificationStatus,
      completedJobs: Number(form.completedJobs) || 0,
      bio: form.bio,
    };

    try {
      if (editingTech) {
        await api.put(`/technicians/${editingTech._id}`, payload);
        showToast('টেকনিশিয়ান প্রোফাইল আপডেট হয়েছে।', 'success');
      } else {
        await api.post('/technicians', payload);
        showToast('নতুন টেকনিশিয়ান যুক্ত হয়েছে।', 'success');
      }
      setModalOpen(false);
      loadTechnicians();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  };

  const handleDelete = async (tech: Technician) => {
    if (!window.confirm(`আপনি কি নিশ্চিতভাবে ${tech.name} (${tech.technicianId}) ডিলিট করতে চান?`)) return;
    try {
      await api.delete(`/technicians/${tech._id}`);
      showToast('টেকনিশিয়ান ডিলিট করা হয়েছে।', 'success');
      loadTechnicians();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  };

  const toggleCategory = (catId: string) => {
    setForm((prev) => ({
      ...prev,
      serviceCategories: prev.serviceCategories.includes(catId)
        ? prev.serviceCategories.filter((id) => id !== catId)
        : [...prev.serviceCategories, catId],
    }));
  };

  return (
    <div className="space-y-6">
      <PageMeta title="টেকনিশিয়ান ম্যানেজমেন্ট | Rabbit Service Admin" description="টেকনিশিয়ান টিম পরিচালনা করুন।" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-heading font-bold text-2xl text-[#15181E]">টেকনিশিয়ান ম্যানেজমেন্ট</h2>
        <button type="button" onClick={() => openModal()} className="btn-primary text-sm">
          <Plus className="w-4 h-4" />
          <span>নতুন টেকনিশিয়ান</span>
        </button>
      </div>

      {loading ? (
        <LoadingState />
      ) : (
        <div className="bg-white rounded-2xl border border-[#ECE6E0] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FFF4EC] text-xs font-bold">
              <tr>
                <th className="py-3 px-4">আইডি ও নাম</th>
                <th className="py-3 px-4">দক্ষতা ও এলাকা</th>
                <th className="py-3 px-4">প্রাপ্যতা</th>
                <th className="py-3 px-4">সম্পন্ন কাজ</th>
                <th className="py-3 px-4 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE6E0]">
              {technicians.map((t) => (
                <tr key={t._id}>
                  <td className="py-3 px-4">
                    <p className="font-mono text-xs font-bold text-[#0F1448]">{t.technicianId}</p>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-xs text-[#5A6470]">{t.phone}</p>
                  </td>
                  <td className="py-3 px-4 text-xs">
                    <p className="font-medium text-[#15181E]">{t.skills.join(', ')}</p>
                    <p className="text-[#5A6470]">{t.serviceAreas.join(', ')}</p>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        t.availabilityStatus === 'Active'
                          ? 'bg-[#E3F6EA] text-[#11603A]'
                          : t.availabilityStatus === 'Busy'
                          ? 'bg-[#FFE7DC] text-[#5B14E8]'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {t.availabilityStatus}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-bold">{t.completedJobs}</td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => openModal(t)}
                      className="btn-outline text-xs min-h-[34px] px-3"
                    >
                      <Pencil className="w-3.5 h-3.5" /> এডিট
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(t)}
                      className="btn-outline text-xs text-red-600 border-red-200 min-h-[34px] px-2.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-heading font-bold text-xl">
                {editingTech ? 'টেকনিশিয়ান এডিট' : 'নতুন টেকনিশিয়ান'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="নাম (বাংলা)"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
              <input
                required
                placeholder="ID (RS-109)"
                value={form.technicianId}
                onChange={(e) => setForm({ ...form, technicianId: e.target.value.toUpperCase() })}
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="মোবাইল (01XXXXXXXXX)"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
              <input
                required
                placeholder="অভিজ্ঞতা (যেমন: ৫ বছর)"
                value={form.experience}
                onChange={(e) => setForm({ ...form, experience: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
            </div>

            <input
              required
              placeholder="দক্ষতাসমূহ (কমা দিয়ে)"
              value={form.skillsText}
              onChange={(e) => setForm({ ...form, skillsText: e.target.value })}
              className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
            />

            <input
              required
              placeholder="সেবা এলাকা (কমা দিয়ে)"
              value={form.serviceAreasText}
              onChange={(e) => setForm({ ...form, serviceAreasText: e.target.value })}
              className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
            />

            <div>
              <label className="block text-xs font-bold mb-1">সার্ভিস ক্যাটাগরি</label>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <button
                    key={c._id}
                    type="button"
                    onClick={() => toggleCategory(c._id)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold border ${
                      form.serviceCategories.includes(c._id)
                        ? 'bg-[#0F1448] text-white border-[#0F1448]'
                        : 'bg-white border-[#ECE6E0]'
                    }`}
                  >
                    {c.nameEn}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <select
                value={form.availabilityStatus}
                onChange={(e) =>
                  setForm({ ...form, availabilityStatus: e.target.value as 'Active' | 'Busy' | 'On Leave' })
                }
                className="h-10 px-3 rounded-xl border border-[#ECE6E0] bg-white text-sm"
              >
                <option value="Active">Active</option>
                <option value="Busy">Busy</option>
                <option value="On Leave">On Leave</option>
              </select>

              <select
                value={form.verificationStatus}
                onChange={(e) =>
                  setForm({
                    ...form,
                    verificationStatus: e.target.value as 'Demo Profile' | 'Pending Verification' | 'Office Verified',
                  })
                }
                className="h-10 px-3 rounded-xl border border-[#ECE6E0] bg-white text-sm"
              >
                <option value="Demo Profile">Demo Profile</option>
                <option value="Pending Verification">Pending Verification</option>
                <option value="Office Verified">Office Verified</option>
              </select>
            </div>

            <textarea
              rows={2}
              placeholder="সংক্ষিপ্ত পরিচিতি"
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full p-3 rounded-xl border border-[#ECE6E0] text-sm"
            />

            <button type="submit" className="btn-primary w-full">
              সেভ করুন
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
