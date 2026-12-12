import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { api, getApiErrorMessage } from '../../services/api';
import { useSiteData } from '../../context/SettingsContext';
import { useToast } from '../../context/ToastContext';
import type { PropertyType, ServiceCategory, ServiceItem } from '../../types';
import { LoadingState, PageMeta } from '../../components/common/UiStates';

export const AdminServicesPage: React.FC = () => {
  const { refreshPublicData } = useSiteData();
  const { showToast } = useToast();

  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'services' | 'categories'>('services');

  // Category modal
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<ServiceCategory | null>(null);
  const [catForm, setCatForm] = useState({
    name: '',
    nameEn: '',
    slug: '',
    categoryNumber: '04',
    description: '',
    icon: 'wrench',
    displayOrder: 4,
    activeStatus: true,
  });

  // Service modal
  const [svcModalOpen, setSvcModalOpen] = useState(false);
  const [editingSvc, setEditingSvc] = useState<ServiceItem | null>(null);
  const [svcForm, setSvcForm] = useState({
    category: '',
    name: '',
    nameEn: '',
    slug: '',
    description: '',
    descriptionBn: '',
    startingPrice: 500,
    isDemoPrice: true,
    estimatedDuration: '১–২ ঘণ্টা',
    propertyTypes: ['Residential', 'Commercial'] as PropertyType[],
    tasksText: '',
    pricingText: '',
    faqsText: '',
    featured: false,
    activeStatus: true,
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [cRes, sRes] = await Promise.all([
        api.get('/categories', { params: { all: 'true' } }),
        api.get('/services', { params: { all: 'true' } }),
      ]);
      setCategories(cRes.data?.data || []);
      setServices(sRes.data?.data || []);
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // --- Category handlers ---
  const openCatModal = (cat?: ServiceCategory) => {
    if (cat) {
      setEditingCat(cat);
      setCatForm({
        name: cat.name,
        nameEn: cat.nameEn,
        slug: cat.slug,
        categoryNumber: cat.categoryNumber,
        description: cat.description,
        icon: cat.icon,
        displayOrder: cat.displayOrder,
        activeStatus: cat.activeStatus,
      });
    } else {
      setEditingCat(null);
      setCatForm({
        name: '',
        nameEn: '',
        slug: '',
        categoryNumber: '04',
        description: '',
        icon: 'wrench',
        displayOrder: categories.length + 1,
        activeStatus: true,
      });
    }
    setCatModalOpen(true);
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCat) {
        await api.put(`/categories/${editingCat._id}`, catForm);
        showToast('ক্যাটাগরি আপডেট হয়েছে।', 'success');
      } else {
        await api.post('/categories', catForm);
        showToast('নতুন ক্যাটাগরি তৈরি হয়েছে।', 'success');
      }
      setCatModalOpen(false);
      await Promise.all([loadData(), refreshPublicData()]);
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!window.confirm('আপনি কি নিশ্চিতভাবে এই ক্যাটাগরিটি ডিলিট করতে চান?')) return;
    try {
      await api.delete(`/categories/${id}`);
      showToast('ক্যাটাগরি ডিলিট হয়েছে।', 'success');
      await Promise.all([loadData(), refreshPublicData()]);
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  };

  // --- Service handlers ---
  const openSvcModal = (svc?: ServiceItem) => {
    if (svc) {
      setEditingSvc(svc);
      const catId = typeof svc.category === 'string' ? svc.category : svc.category._id;
      setSvcForm({
        category: catId,
        name: svc.name,
        nameEn: svc.nameEn,
        slug: svc.slug,
        description: svc.description,
        descriptionBn: svc.descriptionBn || '',
        startingPrice: svc.startingPrice,
        isDemoPrice: svc.isDemoPrice,
        estimatedDuration: svc.estimatedDuration,
        propertyTypes: svc.propertyTypes,
        tasksText: (svc.tasks || []).map((t) => `${t.title} | ${t.titleBn || ''}`).join('\n'),
        pricingText: (svc.pricingItems || [])
          .map((p) => `${p.name} | ${p.nameBn || ''} | ${p.priceAmount} | ${p.unit || 'প্রতি সার্ভিস'}`)
          .join('\n'),
        faqsText: (svc.faqs || []).map((f) => `${f.question} | ${f.answer}`).join('\n'),
        featured: svc.featured,
        activeStatus: svc.activeStatus,
      });
    } else {
      setEditingSvc(null);
      setSvcForm({
        category: categories[0]?._id || '',
        name: '',
        nameEn: '',
        slug: '',
        description: '',
        descriptionBn: '',
        startingPrice: 500,
        isDemoPrice: true,
        estimatedDuration: '১–২ ঘণ্টা',
        propertyTypes: ['Residential', 'Commercial'],
        tasksText: 'General Inspection | সাধারণ পরিদর্শন',
        pricingText: 'Basic Visit | প্রাথমিক পরিদর্শন | 500 | প্রতি ভিজিট',
        faqsText: '',
        featured: false,
        activeStatus: true,
      });
    }
    setSvcModalOpen(true);
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    const tasks = svcForm.tasksText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [title, titleBn] = line.split('|').map((s) => s.trim());
        return { title, titleBn: titleBn || '' };
      });

    const pricingItems = svcForm.pricingText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [name, nameBn, priceStr, unit] = line.split('|').map((s) => s.trim());
        const priceAmount = Number(priceStr) || 0;
        return {
          name,
          nameBn: nameBn || '',
          priceAmount,
          priceLabel: `৳${priceAmount.toLocaleString('bn-BD')} (ডেমো)`,
          unit: unit || 'প্রতি সার্ভিস',
          isDemoPrice: svcForm.isDemoPrice,
        };
      });

    const faqs = svcForm.faqsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [question, answer] = line.split('|').map((s) => s.trim());
        return { question, answer: answer || '' };
      });

    const payload = {
      category: svcForm.category,
      name: svcForm.name,
      nameEn: svcForm.nameEn,
      slug: svcForm.slug,
      description: svcForm.description,
      descriptionBn: svcForm.descriptionBn,
      startingPrice: Number(svcForm.startingPrice) || 0,
      isDemoPrice: svcForm.isDemoPrice,
      estimatedDuration: svcForm.estimatedDuration,
      propertyTypes: svcForm.propertyTypes,
      tasks,
      pricingItems,
      faqs,
      featured: svcForm.featured,
      activeStatus: svcForm.activeStatus,
    };

    try {
      if (editingSvc) {
        await api.put(`/services/${editingSvc._id}`, payload);
        showToast('সার্ভিস আপডেট হয়েছে।', 'success');
      } else {
        await api.post('/services', payload);
        showToast('নতুন সার্ভিস যুক্ত হয়েছে।', 'success');
      }
      setSvcModalOpen(false);
      await Promise.all([loadData(), refreshPublicData()]);
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!window.confirm('আপনি কি নিশ্চিতভাবে এই সার্ভিসটি ডিলিট করতে চান?')) return;
    try {
      await api.delete(`/services/${id}`);
      showToast('সার্ভিস ডিলিট হয়েছে।', 'success');
      await Promise.all([loadData(), refreshPublicData()]);
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  };

  const togglePropType = (pt: PropertyType) => {
    setSvcForm((prev) => ({
      ...prev,
      propertyTypes: prev.propertyTypes.includes(pt)
        ? prev.propertyTypes.filter((x) => x !== pt)
        : [...prev.propertyTypes, pt],
    }));
  };

  return (
    <div className="space-y-6">
      <PageMeta title="সার্ভিস ও ক্যাটাগরি | Rabbit Service Admin" description="সার্ভিস ক্যাটালগ ম্যানেজমেন্ট।" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('services')}
            className={tab === 'services' ? 'btn-primary text-sm' : 'btn-outline text-sm'}
          >
            সার্ভিস ({services.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('categories')}
            className={tab === 'categories' ? 'btn-primary text-sm' : 'btn-outline text-sm'}
          >
            ক্যাটাগরি ({categories.length})
          </button>
        </div>

        <button
          type="button"
          onClick={() => (tab === 'services' ? openSvcModal() : openCatModal())}
          className="btn-teal text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>{tab === 'services' ? 'নতুন সার্ভিস যুক্ত করুন' : 'নতুন ক্যাটাগরি'}</span>
        </button>
      </div>

      {loading ? (
        <LoadingState />
      ) : tab === 'categories' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <div key={cat._id} className="bg-white rounded-2xl border border-[#ECE6E0] p-5 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#FF5A1F]">CAT {cat.categoryNumber}</span>
                <h3 className="font-heading font-bold text-lg">{cat.nameEn}</h3>
                <p className="text-sm font-semibold text-[#0F4C5C]">{cat.name}</p>
                <p className="text-xs text-[#5A6470] mt-2">{cat.description}</p>
              </div>
              <div className="flex gap-2 pt-4 mt-4 border-t border-[#ECE6E0]">
                <button type="button" onClick={() => openCatModal(cat)} className="btn-outline text-xs flex-1 min-h-[36px]">
                  <Pencil className="w-3.5 h-3.5" /> এডিট
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteCategory(cat._id)}
                  className="btn-outline text-xs text-red-600 border-red-200 min-h-[36px] px-3"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#ECE6E0] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FFF4EC] text-xs font-bold">
              <tr>
                <th className="py-3 px-4">সার্ভিস</th>
                <th className="py-3 px-4">ক্যাটাগরি</th>
                <th className="py-3 px-4">শুরুর দাম</th>
                <th className="py-3 px-4">অবস্থা</th>
                <th className="py-3 px-4 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE6E0]">
              {services.map((svc) => {
                const cat = typeof svc.category === 'string' ? null : svc.category;
                return (
                  <tr key={svc._id}>
                    <td className="py-3 px-4">
                      <p className="font-semibold">{svc.name}</p>
                      <p className="text-xs text-[#5A6470]">{svc.nameEn}</p>
                    </td>
                    <td className="py-3 px-4 text-xs">{cat?.nameEn}</td>
                    <td className="py-3 px-4 font-bold text-[#FF5A1F]">৳{svc.startingPrice}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          svc.activeStatus ? 'bg-[#E3F6EA] text-[#11603A]' : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {svc.activeStatus ? 'Active' : 'Hidden'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => openSvcModal(svc)}
                        className="btn-outline text-xs min-h-[34px] px-3"
                      >
                        এডিট
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteService(svc._id)}
                        className="btn-outline text-xs text-red-600 border-red-200 min-h-[34px] px-2.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Category Modal */}
      {catModalOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleSaveCategory}
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-heading font-bold text-xl">
                {editingCat ? 'ক্যাটাগরি এডিট' : 'নতুন ক্যাটাগরি'}
              </h3>
              <button type="button" onClick={() => setCatModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              required
              placeholder="বাংলা নাম"
              value={catForm.name}
              onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
              className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0]"
            />
            <input
              required
              placeholder="English Name"
              value={catForm.nameEn}
              onChange={(e) => setCatForm({ ...catForm, nameEn: e.target.value })}
              className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0]"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="slug (e.g. home-repair)"
                value={catForm.slug}
                onChange={(e) => setCatForm({ ...catForm, slug: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0]"
              />
              <input
                placeholder="Category Number (01)"
                value={catForm.categoryNumber}
                onChange={(e) => setCatForm({ ...catForm, categoryNumber: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0]"
              />
            </div>
            <textarea
              required
              rows={2}
              placeholder="Description"
              value={catForm.description}
              onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
              className="w-full p-3 rounded-xl border border-[#ECE6E0]"
            />
            <button type="submit" className="btn-primary w-full">
              সেভ করুন
            </button>
          </form>
        </div>
      )}

      {/* Service Modal */}
      {svcModalOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleSaveService}
            className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-heading font-bold text-xl">
                {editingSvc ? 'সার্ভিস এডিট' : 'নতুন সার্ভিস যুক্ত করুন'}
              </h3>
              <button type="button" onClick={() => setSvcModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">ক্যাটাগরি *</label>
                <select
                  value={svcForm.category}
                  onChange={(e) => setSvcForm({ ...svcForm, category: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] bg-white text-sm"
                >
                  {categories.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.nameEn}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Slug *</label>
                <input
                  required
                  value={svcForm.slug}
                  onChange={(e) => setSvcForm({ ...svcForm, slug: e.target.value.toLowerCase() })}
                  placeholder="ac-servicing-repair"
                  className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                placeholder="বাংলা নাম *"
                value={svcForm.name}
                onChange={(e) => setSvcForm({ ...svcForm, name: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
              <input
                required
                placeholder="English Name *"
                value={svcForm.nameEn}
                onChange={(e) => setSvcForm({ ...svcForm, nameEn: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
              />
            </div>

            <textarea
              required
              rows={2}
              placeholder="English Description *"
              value={svcForm.description}
              onChange={(e) => setSvcForm({ ...svcForm, description: e.target.value })}
              className="w-full p-3 rounded-xl border border-[#ECE6E0] text-sm"
            />
            <textarea
              rows={2}
              placeholder="বাংলা বিবরণ"
              value={svcForm.descriptionBn}
              onChange={(e) => setSvcForm({ ...svcForm, descriptionBn: e.target.value })}
              className="w-full p-3 rounded-xl border border-[#ECE6E0] text-sm"
            />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">শুরুর দাম (৳)</label>
                <input
                  type="number"
                  min={0}
                  value={svcForm.startingPrice}
                  onChange={(e) => setSvcForm({ ...svcForm, startingPrice: Number(e.target.value) })}
                  className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">সম্ভাব্য সময়</label>
                <input
                  value={svcForm.estimatedDuration}
                  onChange={(e) => setSvcForm({ ...svcForm, estimatedDuration: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-[#ECE6E0] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Property Types</label>
              <div className="flex flex-wrap gap-2">
                {(['Residential', 'Commercial', 'New Construction'] as const).map((pt) => (
                  <button
                    key={pt}
                    type="button"
                    onClick={() => togglePropType(pt)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold border ${
                      svcForm.propertyTypes.includes(pt)
                        ? 'bg-[#0F4C5C] text-white border-[#0F4C5C]'
                        : 'bg-white border-[#ECE6E0]'
                    }`}
                  >
                    {pt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Tasks (প্রতি লাইনে: English | বাংলা)</label>
              <textarea
                rows={3}
                value={svcForm.tasksText}
                onChange={(e) => setSvcForm({ ...svcForm, tasksText: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#ECE6E0] text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                Pricing Items (প্রতি লাইনে: English | বাংলা | Amount | Unit)
              </label>
              <textarea
                rows={3}
                value={svcForm.pricingText}
                onChange={(e) => setSvcForm({ ...svcForm, pricingText: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#ECE6E0] text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">FAQs (প্রতি লাইনে: প্রশ্ন | উত্তর)</label>
              <textarea
                rows={2}
                value={svcForm.faqsText}
                onChange={(e) => setSvcForm({ ...svcForm, faqsText: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#ECE6E0] text-xs font-mono"
              />
            </div>

            <div className="flex flex-wrap gap-4 text-sm">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={svcForm.featured}
                  onChange={(e) => setSvcForm({ ...svcForm, featured: e.target.checked })}
                />
                <span>হোমপেজে Featured</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={svcForm.activeStatus}
                  onChange={(e) => setSvcForm({ ...svcForm, activeStatus: e.target.checked })}
                />
                <span>Active (দৃশ্যমান)</span>
              </label>
            </div>

            <button type="submit" className="btn-primary w-full">
              সার্ভিস সেভ করুন
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
