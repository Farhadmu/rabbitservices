import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
import type { ServiceCategory, ServiceItem, WebsiteSettings } from '../types';

const FALLBACK_SETTINGS: WebsiteSettings = {
  companyName: 'Rabbit Service',
  taglineBn: 'আপনার প্রয়োজনে, আমরা হাজির',
  taglineEn: 'Complete Home & Property Solutions',
  announcementText:
    'নমুনা মূল্য ও ডেমো প্রোফাইল প্রদর্শিত | মেরামত • রক্ষণাবেক্ষণ • নির্মাণ কারিগরি সেবা | ৫ দিনের ফ্রি সার্ভিস গ্যারান্টি',
  phone: '01712-345678',
  whatsapp: '8801712345678',
  email: 'info@rabbitservice.bd',
  officeAddress: 'রামপুরা, ঢাকা–১২১৯ (ডেমো অফিস ঠিকানা)',
  socialLinks: {
    facebook: 'https://facebook.com/rabbitservice.bd',
    instagram: 'https://instagram.com/rabbitservice.bd',
  },
  businessHours: 'প্রতিদিন সকাল ৮টা – রাত ১০টা',
  serviceAreas: [
    { name: 'রামপুরা', slug: 'rampura', coords: { x: 58, y: 54 }, active: true },
    { name: 'বাড্ডা', slug: 'badda', coords: { x: 64, y: 40 }, active: true },
    { name: 'মতিঝিল', slug: 'motijheel', coords: { x: 52, y: 74 }, active: true },
    { name: 'মিরপুর', slug: 'mirpur', coords: { x: 30, y: 34 }, active: true },
    { name: 'উত্তরা', slug: 'uttara', coords: { x: 46, y: 18 }, active: true },
    { name: 'ধানমন্ডি', slug: 'dhanmondi', coords: { x: 36, y: 65 }, active: true },
    { name: 'গুলশান', slug: 'gulshan', coords: { x: 54, y: 36 }, active: true },
    { name: 'মোহাম্মদপুর', slug: 'mohammadpur', coords: { x: 26, y: 58 }, active: true },
    { name: 'বনশ্রী', slug: 'banasree', coords: { x: 70, y: 58 }, active: true },
    { name: 'খিলগাঁও', slug: 'khilgaon', coords: { x: 66, y: 68 }, active: true },
  ],
  warrantySettings: {
    durationDays: 5,
    title: '5-Day Free Service Guarantee',
    titleBn: '৫ দিনের ফ্রি সার্ভিস গ্যারান্টি',
    summary:
      'কাজ শেষ হওয়ার ৫ দিনের মধ্যে একই সমস্যা পুনরায় দেখা দিলে Rabbit Service শর্ত সাপেক্ষে কোনো লেবার চার্জ ছাড়াই ফলো-আপ সার্ভিস দেবে।',
    terms: [
      'এই গ্যারান্টি শুধুমাত্র টেকনিশিয়ানের লেবার চার্জের ক্ষেত্রে প্রযোজ্য।',
      'প্রয়োজনীয় যন্ত্রাংশ বা উপকরণের খরচ আলাদাভাবে প্রযোজ্য হবে।',
      'টেকনিশিয়ানের যাতায়াত খরচ গ্রাহকের বহন করতে হবে।',
      'শুধুমাত্র মূল সার্ভিসের সময় রিপোর্ট করা একই সমস্যার পুনরাবৃত্তির ক্ষেত্রেই গ্যারান্টি প্রযোজ্য।',
      'দুর্ঘটনা, অপব্যবহার বা বাহ্যিক ক্ষতির কারণে সৃষ্ট সমস্যা এই গ্যারান্টির আওতাভুক্ত নয়।',
    ],
  },
};

interface SettingsContextValue {
  settings: WebsiteSettings;
  categories: ServiceCategory[];
  services: ServiceItem[];
  loading: boolean;
  error: string | null;
  refreshPublicData: () => Promise<void>;
}

const SettingsContext = createContext<SettingsContextValue>({
  settings: FALLBACK_SETTINGS,
  categories: [],
  services: [],
  loading: true,
  error: null,
  refreshPublicData: async () => {},
});

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<WebsiteSettings>(FALLBACK_SETTINGS);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshPublicData = useCallback(async () => {
    try {
      setError(null);
      const [settingsRes, categoriesRes, servicesRes] = await Promise.all([
        api.get('/settings'),
        api.get('/categories'),
        api.get('/services'),
      ]);
      if (settingsRes.data?.data) setSettings(settingsRes.data.data);
      if (categoriesRes.data?.data) setCategories(categoriesRes.data.data);
      if (servicesRes.data?.data) setServices(servicesRes.data.data);
    } catch (_err) {
      setError('সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি।');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPublicData();
  }, [refreshPublicData]);

  return (
    <SettingsContext.Provider
      value={{
        settings,
        categories,
        services,
        loading,
        error,
        refreshPublicData,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSiteData = () => useContext(SettingsContext);
