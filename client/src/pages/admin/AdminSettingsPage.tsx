import React, { useEffect, useState } from 'react';
import { Save, Plus, Trash2 } from 'lucide-react';
import { api, getApiErrorMessage } from '../../services/api';
import { useSiteData } from '../../context/SettingsContext';
import { useToast } from '../../context/ToastContext';
import type { WebsiteSettings } from '../../types';
import { PageMeta } from '../../components/common/UiStates';

export const AdminSettingsPage: React.FC = () => {
  const { settings, refreshPublicData } = useSiteData();
  const { showToast } = useToast();

  const [form, setForm] = useState<WebsiteSettings>(settings);
  const [newAreaName, setNewAreaName] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/settings', form);
      await refreshPublicData();
      showToast('ওয়েবসাইট সেটিংস আপডেট হয়েছে এবং পাবলিক সাইটে প্রতিফলিত হয়েছে।', 'success');
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  const addArea = () => {
    const trimmed = newAreaName.trim();
    if (!trimmed) return;
    const slug = trimmed.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now().toString().slice(-3);
    setForm((prev) => ({
      ...prev,
      serviceAreas: [
        ...prev.serviceAreas,
        { name: trimmed, slug, coords: { x: 45, y: 50 }, active: true },
      ],
    }));
    setNewAreaName('');
  };

  const removeArea = (slug: string) => {
    setForm((prev) => ({
      ...prev,
      serviceAreas: prev.serviceAreas.filter((a) => a.slug !== slug),
    }));
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <PageMeta title="ওয়েবসাইট সেটিংস | Rabbit Service Admin" description="কেন্দ্রীয় সেটিংস পরিচালনা।" />

      <div>
        <h2 className="font-heading font-bold text-2xl text-[#15181E]">ওয়েবসাইট সেটিংস</h2>
        <p className="text-sm text-[#5A6470]">এখানে পরিবর্তন করলে পাবলিক হেডার, ফুটার, যোগাযোগ ও এলাকা সাথে সাথে আপডেট হবে।</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-white rounded-2xl border border-[#ECE6E0] p-6 space-y-4">
          <h3 className="font-heading font-bold text-lg">কোম্পানি ও যোগাযোগের তথ্য</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">কোম্পানির নাম</label>
              <input
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">লোগো URL (ঐচ্ছিক)</label>
              <input
                value={form.logoUrl || ''}
                onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
                placeholder="খালি রাখলে ডিফল্ট SVG লোগো দেখাবে"
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold mb-1">অ্যানাউন্সমেন্ট বার টেক্সট</label>
            <input
              value={form.announcementText}
              onChange={(e) => setForm({ ...form, announcementText: e.target.value })}
              className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">ফোন নম্বর</label>
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">হোয়াটসঅ্যাপ নম্বর</label>
              <input
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">ইমেইল</label>
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">অফিস ঠিকানা</label>
              <input
                value={form.officeAddress}
                onChange={(e) => setForm({ ...form, officeAddress: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">সেবার সময়সূচি (Business Hours)</label>
              <input
                value={form.businessHours}
                onChange={(e) => setForm({ ...form, businessHours: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">Facebook লিংক</label>
              <input
                value={form.socialLinks?.facebook || ''}
                onChange={(e) =>
                  setForm({ ...form, socialLinks: { ...form.socialLinks, facebook: e.target.value } })
                }
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Instagram লিংক</label>
              <input
                value={form.socialLinks?.instagram || ''}
                onChange={(e) =>
                  setForm({ ...form, socialLinks: { ...form.socialLinks, instagram: e.target.value } })
                }
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
            </div>
          </div>
        </div>

        {/* Service Areas */}
        <div className="bg-white rounded-2xl border border-[#ECE6E0] p-6 space-y-4">
          <h3 className="font-heading font-bold text-lg">সেবা এলাকাসমূহ (Service Areas)</h3>
          <div className="flex gap-2">
            <input
              value={newAreaName}
              onChange={(e) => setNewAreaName(e.target.value)}
              placeholder="নতুন এলাকার নাম (যেমন: মগবাজার)"
              className="flex-1 h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
            />
            <button type="button" onClick={addArea} className="btn-teal text-sm">
              <Plus className="w-4 h-4" /> যোগ করুন
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {form.serviceAreas.map((area) => (
              <span
                key={area.slug}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FFF4EC] border border-[#ECE6E0] text-sm"
              >
                <span>{area.name}</span>
                <button
                  type="button"
                  onClick={() => removeArea(area.slug)}
                  className="text-red-500 hover:text-red-700"
                  aria-label={`Remove ${area.name}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Warranty Settings */}
        <div className="bg-white rounded-2xl border border-[#ECE6E0] p-6 space-y-4">
          <h3 className="font-heading font-bold text-lg">সার্ভিস গ্যারান্টি সেটিংস (৫ দিন)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">গ্যারান্টি মেয়াদ (দিন)</label>
              <input
                type="number"
                min={1}
                value={form.warrantySettings.durationDays}
                onChange={(e) =>
                  setForm({
                    ...form,
                    warrantySettings: { ...form.warrantySettings, durationDays: Number(e.target.value) || 5 },
                  })
                }
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold mb-1">শিরোনাম (বাংলা)</label>
              <input
                value={form.warrantySettings.titleBn}
                onChange={(e) =>
                  setForm({
                    ...form,
                    warrantySettings: { ...form.warrantySettings, titleBn: e.target.value },
                  })
                }
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">সারসংক্ষেপ</label>
            <textarea
              rows={2}
              value={form.warrantySettings.summary}
              onChange={(e) =>
                setForm({
                  ...form,
                  warrantySettings: { ...form.warrantySettings, summary: e.target.value },
                })
              }
              className="w-full p-3 rounded-xl border border-[#ECE6E0] text-sm"
            />
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary">
          <Save className="w-4 h-4" />
          <span>{saving ? 'সেভ হচ্ছে...' : 'সকল সেটিংস সেভ করুন'}</span>
        </button>
      </form>
    </div>
  );
};
