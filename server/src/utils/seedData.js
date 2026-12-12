const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');
const ServiceCategory = require('../models/ServiceCategory');
const Service = require('../models/Service');
const Technician = require('../models/Technician');
const WebsiteSettings = require('../models/WebsiteSettings');

const CATEGORIES_DATA = [
  {
    categoryNumber: '01',
    name: 'হোম রিপেয়ার ও কেয়ার',
    nameEn: 'Home Repair & Care',
    slug: 'home-repair-care',
    description: 'Reliable Repairs. Quality Workmanship.',
    descriptionBn: 'বাসা ও অফিসের দৈনন্দিন মেরামত, রক্ষণাবেক্ষণ ও নির্ভরযোগ্য কারিগরি সমাধান।',
    icon: 'wrench',
    displayOrder: 1,
    propertyTypes: ['Residential', 'Commercial'],
  },
  {
    categoryNumber: '02',
    name: 'প্রপার্টি মেইনটেন্যান্স ও সাপোর্ট',
    nameEn: 'Property Maintenance & Support',
    slug: 'property-maintenance-support',
    description: 'Keeping Your Property Functional, Clean & Well-Maintained.',
    descriptionBn: 'আপনার প্রপার্টিকে পরিষ্কার, সুরক্ষিত ও কার্যকর রাখার সম্পূর্ণ মেইনটেন্যান্স ও রিলোকেশন সাপোর্ট।',
    icon: 'building',
    displayOrder: 2,
    propertyTypes: ['Residential', 'Commercial'],
  },
  {
    categoryNumber: '03',
    name: 'নিউ কনস্ট্রাকশন ও ইনস্টলেশন',
    nameEn: 'New Construction & Installation',
    slug: 'new-construction-installation',
    description: 'Professional Installation. Complete Property Solutions.',
    descriptionBn: 'নতুন নির্মিত ভবন, ফ্ল্যাট ও কমার্শিয়াল স্পেসের পূর্ণাঙ্গ কারিগরি ইনস্টলেশন ও ফিনিশিং সলিউশন।',
    icon: 'hard-hat',
    displayOrder: 3,
    propertyTypes: ['New Construction', 'Commercial', 'Residential'],
  },
];

function buildServicesData(categoryMap) {
  const c1 = categoryMap['home-repair-care'];
  const c2 = categoryMap['property-maintenance-support'];
  const c3 = categoryMap['new-construction-installation'];

  const standardFaqs = (serviceTitleBn) => [
    {
      question: `${serviceTitleBn} এর কাজের খরচ কীভাবে নির্ধারিত হয়?`,
      answer:
        'কাজের ধরন, পরিধি এবং প্রয়োজনীয় যন্ত্রাংশ অনুযায়ী চূড়ান্ত খরচ নির্ধারিত হয়। কাজ শুরুর আগেই টেকনিশিয়ান পরিদর্শন করে স্বচ্ছ ধারণা দেবেন।',
    },
    {
      question: '৫ দিনের ফ্রি সার্ভিস গ্যারান্টি কীভাবে প্রযোজ্য?',
      answer:
        'সার্ভিস সম্পন্ন হওয়ার ৫ দিনের মধ্যে মূল রিপোর্টকৃত একই সমস্যা পুনরায় দেখা দিলে লেবার চার্জ ছাড়াই ফলো-আপ সার্ভিস দেওয়া হবে (যন্ত্রাংশ ও যাতায়াত খরচ শর্তসাপেক্ষ)।',
    },
  ];

  const services = [
    // ================= CATEGORY 01: HOME REPAIR & CARE =================
    {
      category: c1,
      name: 'এয়ার কন্ডিশনিং (AC) সার্ভিসিং ও রিপেয়ার',
      nameEn: 'Air Conditioning (AC) Servicing & Repair',
      slug: 'ac-servicing-repair',
      description:
        'Complete AC installation, removal, deep cleaning, gas refilling, cooling diagnostics, and electrical component repair for residential and commercial units.',
      descriptionBn:
        'বাসা ও অফিসের স্প্লিট ও উইন্ডো এসির ইনস্টলেশন, রিমুভাল, জেট ওয়াশ সার্ভিসিং, গ্যাস রিফিলিং, লিকেজ মেরামত এবং কুলিং ও ইলেকট্রিক্যাল সমস্যার পূর্ণাঙ্গ সমাধান।',
      tasks: [
        {
          title: 'AC Installation & Removal',
          titleBn: 'এসি ইনস্টলেশন ও রিমুভাল',
          description: 'নিরাপদ মাউন্টিং, কপার পাইপ সংযোগ, ভ্যাকুয়াম টেস্ট ও নিরাপদ আনইনস্টলেশন।',
        },
        {
          title: 'General Servicing & Cleaning',
          titleBn: 'জেনারেল সার্ভিসিং ও ক্লিনিং',
          description: 'ইনডোর ও আউটডোর ইউনিট জেট ক্লিনিং, ফিল্টার ও ড্রেন লাইন পরিষ্কার।',
        },
        {
          title: 'Gas Refilling & Leakage Repair',
          titleBn: 'গ্যাস রিফিলিং ও লিকেজ মেরামত',
          description: 'নাইট্রোজেন প্রেসার টেস্ট, লিকেজ সিলিং এবং সঠিক গ্রেডের রেফ্রিজারেন্ট চার্জ।',
        },
        {
          title: 'Cooling Problems & Fault Diagnosis',
          titleBn: 'কুলিং সমস্যা ও ফল্ট ডায়াগনোসিস',
          description: 'কম্প্রেসর, সেন্সর, থার্মোস্ট্যাট ও এয়ারফ্লো সংক্রান্ত সমস্যার নির্ভুল নির্ণয়।',
        },
        {
          title: 'AC Electrical & Component Repair',
          titleBn: 'এসি ইলেকট্রিক্যাল ও কম্পোনেন্ট মেরামত',
          description: 'পিসিবি সার্কিট, ক্যাপাসিটর, কন্টাক্টর এবং ফ্যান মোটর মেরামত বা পরিবর্তন।',
        },
      ],
      pricingItems: [
        { name: 'General AC Servicing (Jet Wash)', nameBn: 'জেনারেল এসি সার্ভিসিং (জেট ওয়াশ)', priceAmount: 700, priceLabel: '৳৭০০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
        { name: 'AC Installation (Split)', nameBn: 'এসি ইনস্টলেশন (স্প্লিট)', priceAmount: 1500, priceLabel: '৳১,৫০০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
        { name: 'AC Uninstallation / Removal', nameBn: 'এসি রিমুভাল', priceAmount: 800, priceLabel: '৳৮০০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
        { name: 'Gas Refill & Leakage Check', nameBn: 'গ্যাস রিফিলিং ও লিকেজ চেক', priceAmount: 1800, priceLabel: '৳১,৮০০ থেকে (ডেমো)', unit: 'কাজের ধরন অনুযায়ী', isDemoPrice: true },
        { name: 'Fault Inspection & Diagnosis', nameBn: 'ফল্ট ইন্সপেকশন ও ডায়াগনোসিস', priceAmount: 400, priceLabel: '৳৪০০ (ডেমো)', unit: 'প্রতি ভিজিট', isDemoPrice: true },
      ],
      startingPrice: 700,
      isDemoPrice: true,
      estimatedDuration: '১–৩ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial', 'New Construction'],
      benefits: [
        'দক্ষ এসি টেকনিশিয়ান দ্বারা নিরাপদ কাজ',
        'স্পষ্ট ও স্বচ্ছ ডেমো মূল্য তালিকা',
        'কাজের পর ৫ দিনের ফ্রি সার্ভিস গ্যারান্টি',
        'বাসা ও অফিস উভয় প্রপার্টির উপযোগী সেবা',
      ],
      faqs: [
        {
          question: 'এসিতে গ্যাস রিফিল করার আগে কি লিকেজ চেক করা হয়?',
          answer: 'হ্যাঁ, গ্যাস রিফিলের আগে লিকেজ পরীক্ষা ও মেরামত করে তারপর সঠিক মাত্রায় গ্যাস চার্জ করা হয়।',
        },
        ...standardFaqs('এসি সার্ভিসিং'),
      ],
      icon: 'wind',
      illustrationType: 'ac',
      skillTags: ['এসি সার্ভিস', 'এসি ইনস্টলেশন', 'কুলিং রিপেয়ার'],
      featured: true,
      isDraftContent: false,
      displayOrder: 1,
    },
    {
      category: c1,
      name: 'রেফ্রিজারেটর ও ফ্রিজার রিপেয়ার',
      nameEn: 'Refrigerator & Freezer Repair',
      slug: 'refrigerator-freezer-repair',
      description:
        'Comprehensive servicing for refrigerators and deep freezers including cooling troubleshooting, gas refilling, leakage repair, compressor, and electrical fault repair.',
      descriptionBn:
        'বাসা, রেস্তোরাঁ ও অফিসের সাধারণ ফ্রিজ ও ডিপ ফ্রিজারের সার্ভিসিং, কুলিং ও টেম্পারেচার সমস্যা, গ্যাস রিফিলিং, লিকেজ মেরামত এবং কম্প্রেসর-ইলেকট্রিক্যাল ফল্ট সমাধান।',
      tasks: [
        {
          title: 'Refrigerator & Deep Freezer Servicing',
          titleBn: 'রেফ্রিজারেটর ও ডিপ ফ্রিজার সার্ভিসিং',
          description: 'ইন্টারনাল চেকআপ, কয়েল ক্লিনিং, ড্রেন ক্লিয়ারিং এবং ডোর গ্যাস্কেট পরীক্ষা।',
        },
        {
          title: 'Cooling & Temperature Problems',
          titleBn: 'কুলিং ও তাপমাত্রার সমস্যা সমাধান',
          description: 'ডিফ্রস্ট সিস্টেম, থার্মোস্ট্যাট, সেন্সর এবং কুলিং ব্যালেন্স ঠিক করা।',
        },
        {
          title: 'Gas Refilling & Leakage Repair',
          titleBn: 'গ্যাস রিফিলিং ও লিকেজ মেরামত',
          description: 'পাইপলাইন লিকেজ শনাক্তকরণ, ব্রেজিং এবং সঠিক রেফ্রিজারেন্ট চার্জ।',
        },
        {
          title: 'Compressor & Electrical Fault Repair',
          titleBn: 'কম্প্রেসর ও ইলেকট্রিক্যাল ফল্ট মেরামত',
          description: 'রিলে, ওভারলোড প্রোটেক্টর, পিসিবি এবং কম্প্রেসর সংক্রান্ত কারিগরি মেরামত।',
        },
        {
          title: 'General Maintenance',
          titleBn: 'জেনারেল মেইনটেন্যান্স',
          description: 'নিয়মিত রক্ষণাবেক্ষণ ও দীর্ঘস্থায়ী পারফরম্যান্সের জন্য পূর্ণাঙ্গ চেকআপ।',
        },
      ],
      pricingItems: [
        { name: 'Cooling Diagnosis & Checkup', nameBn: 'কুলিং ডায়াগনোসিস ও চেকআপ', priceAmount: 400, priceLabel: '৳৪০০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
        { name: 'Gas Refill & Leakage Repair', nameBn: 'গ্যাস রিফিল ও লিকেজ মেরামত', priceAmount: 1600, priceLabel: '৳১,৬০০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
        { name: 'Thermostat / Relay Replacement', nameBn: 'থার্মোস্ট্যাট / রিলে রিপ্লেসমেন্ট (লেবার)', priceAmount: 550, priceLabel: '৳৫৫০ থেকে (ডেমো)', unit: 'লেবার চার্জ', isDemoPrice: true },
        { name: 'Deep Freezer General Service', nameBn: 'ডিপ ফ্রিজার জেনারেল সার্ভিস', priceAmount: 650, priceLabel: '৳৬৫০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
      ],
      startingPrice: 400,
      isDemoPrice: true,
      estimatedDuration: '১–২.৫ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial'],
      benefits: [
        'সিঙ্গেল ডোর, ডাবল ডোর ও ডিপ ফ্রিজারের অভিজ্ঞ মিস্ত্রি',
        'লিকেজ টেস্ট ও নিরাপদ গ্যাস চার্জিং',
        '৫ দিনের ফ্রি সার্ভিস গ্যারান্টি (লেবার চার্জ)',
      ],
      faqs: standardFaqs('রেফ্রিজারেটর রিপেয়ার'),
      icon: 'snowflake',
      illustrationType: 'fridge',
      skillTags: ['রেফ্রিজারেটর', 'ফ্রিজার', 'কম্প্রেসর'],
      featured: true,
      isDraftContent: false,
      displayOrder: 2,
    },
    {
      category: c1,
      name: 'ইলেকট্রিক্যাল সার্ভিসিং, ওয়্যারিং ও ফল্ট রিপেয়ার',
      nameEn: 'Electrical Servicing, Wiring & Fault Repair',
      slug: 'electrical-servicing-wiring-fault-repair',
      description:
        'Editable draft: Safe troubleshooting and repair for switches, sockets, circuit breakers, ceiling fans, lights, distribution boards, and internal wiring faults.',
      descriptionBn:
        'খসড়া বিবরণ: সুইচ, সকেট, সার্কিট ব্রেকার (MCB), ফ্যান, লাইট, ডিবি বক্স এবং অভ্যন্তরীণ ওয়্যারিংয়ের শর্ট সার্কিট বা লোড সমস্যার নিরাপদ মেরামত।',
      tasks: [
        { title: 'Switch, Socket & Regulator Repair', titleBn: 'সুইচ, সকেট ও রেগুলেটর মেরামত', description: 'ক্ষতিগ্রস্ত সুইচবোর্ড ও সকেট পরিবর্তন ও নিরাপদ সংযোগ।' },
        { title: 'Circuit Breaker & DB Box Servicing', titleBn: 'সার্কিট ব্রেকার ও ডিবি বক্স সার্ভিসিং', description: 'ব্রেকার ট্রিপ করা, ওভারলোড ও আর্থিং পরীক্ষা।' },
        { title: 'Fan, Light & Appliance Connection', titleBn: 'ফ্যান, লাইট ও যন্ত্রপাতির সংযোগ', description: 'সিলিং ফ্যান, ঝাড়বাতি, আইপিএস ও ওয়াটার হিটার লাইন চেক।' },
      ],
      pricingItems: [
        { name: 'Switch / Socket Repair', nameBn: 'সুইচ ও সকেট মেরামত', priceAmount: 350, priceLabel: '৳৩৫০ থেকে (ডেমো)', unit: 'লেবার চার্জ', isDemoPrice: true },
        { name: 'Ceiling Fan Installation / Repair', nameBn: 'সিলিং ফ্যান ইনস্টলেশন / মেরামত', priceAmount: 400, priceLabel: '৳৪০০ থেকে (ডেমো)', unit: 'প্রতি ফ্যান', isDemoPrice: true },
        { name: 'Electrical Fault Troubleshooting', nameBn: 'ইলেকট্রিক্যাল ফল্ট ডায়াগনোসিস', priceAmount: 450, priceLabel: '৳৪৫০ থেকে (ডেমো)', unit: 'প্রতি ভিজিট', isDemoPrice: true },
      ],
      startingPrice: 350,
      isDemoPrice: true,
      estimatedDuration: '১–২ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial'],
      benefits: ['নিরাপত্তা নীতি মেনে কাজ', 'দক্ষ ইলেকট্রিশিয়ান', '৫ দিনের সার্ভিস গ্যারান্টি'],
      faqs: standardFaqs('ইলেকট্রিক্যাল সার্ভিসিং'),
      icon: 'zap',
      illustrationType: 'electrical',
      skillTags: ['ইলেকট্রিক্যাল', 'ওয়্যারিং', 'ফল্ট রিপেয়ার'],
      featured: true,
      isDraftContent: true,
      displayOrder: 3,
    },
    {
      category: c1,
      name: 'গ্যাস স্টোভ সার্ভিসিং ও রিপেয়ার',
      nameEn: 'Gas Stove Servicing & Repair',
      slug: 'gas-stove-servicing-repair',
      description:
        'Editable draft: Gas stove burner cleaning, auto-ignition repair, gas valve servicing, and leakage safety inspection for domestic and commercial kitchens.',
      descriptionBn:
        'খসড়া বিবরণ: গ্যাসের চুলার বার্নার ক্লিনিং, অটো-ইগনিশন মেরামত, গ্যাস পাইপ/ভালভ লিকেজ পরীক্ষা ও নিরাপদ সার্ভিসিং।',
      tasks: [
        { title: 'Burner Cleaning & Flame Adjustment', titleBn: 'বার্নার ক্লিনিং ও ফ্লেম ঠিক করা', description: 'কম আগুন বা হলুদ শিখার সমস্যা সমাধান।' },
        { title: 'Auto-Ignition & Knob Repair', titleBn: 'অটো-ইগনিশন ও নব মেরামত', description: 'স্পার্ক ইগনিশন ও সুইচ ভালভ সার্ভিসিং।' },
      ],
      pricingItems: [
        { name: 'Single / Double Burner Servicing', nameBn: 'সিঙ্গেল / ডাবল বার্নার সার্ভিসিং', priceAmount: 400, priceLabel: '৳৪০০ থেকে (ডেমো)', unit: 'প্রতি চুলা', isDemoPrice: true },
        { name: 'Auto-Ignition & Leakage Repair', nameBn: 'অটো-ইগনিশন ও লিকেজ মেরামত', priceAmount: 550, priceLabel: '৳৫৫০ থেকে (ডেমো)', unit: 'কাজের ধরন অনুযায়ী', isDemoPrice: true },
      ],
      startingPrice: 400,
      isDemoPrice: true,
      estimatedDuration: '৪৫–৯০ মিনিট',
      propertyTypes: ['Residential', 'Commercial'],
      benefits: ['সতর্ক লিকেজ পরীক্ষা', 'দক্ষ মিস্ত্রি', '৫ দিনের সার্ভিস গ্যারান্টি'],
      faqs: standardFaqs('গ্যাস স্টোভ সার্ভিসিং'),
      icon: 'flame',
      illustrationType: 'gas-stove',
      skillTags: ['গ্যাস স্টোভ', 'লিকেজ রিপেয়ার'],
      featured: false,
      isDraftContent: true,
      displayOrder: 4,
    },
    {
      category: c1,
      name: 'ডোর লক রিপেয়ার, রিপ্লেসমেন্ট ও আনলকিং',
      nameEn: 'Door Lock Repair, Replacement & Unlocking',
      slug: 'door-lock-repair-replacement-unlocking',
      description:
        'Editable draft: Repairing jammed door locks, installing mortise, deadbolt, smart, or cylindrical locks, and safe door unlocking support.',
      descriptionBn:
        'খসড়া বিবরণ: কাঠের ও মেটাল দরজার লক মেরামত, নতুন মর্টিজ বা স্মার্ট লক প্রতিস্থাপন এবং আটকে যাওয়া লক নিরাপদে আনলকিং।',
      tasks: [
        { title: 'Lock Repair & Cylinder Replacement', titleBn: 'লক মেরামত ও সিলিন্ডার বদলানো', description: 'জ্যাম হয়ে যাওয়া বা নষ্ট হ্যান্ডেল-লক ঠিক করা।' },
        { title: 'New Door Lock Installation', titleBn: 'নতুন ডোর লক ইনস্টলেশন', description: 'মেইন ডোর, রুম ডোর ও অফিস ডোর লক ফিটিং।' },
      ],
      pricingItems: [
        { name: 'Door Lock Repair / Unlocking', nameBn: 'ডোর লক মেরামত / আনলকিং', priceAmount: 450, priceLabel: '৳৪৫০ থেকে (ডেমো)', unit: 'প্রতি লক', isDemoPrice: true },
        { name: 'New Lock Installation', nameBn: 'নতুন লক ইনস্টলেশন', priceAmount: 600, priceLabel: '৳৬০০ থেকে (ডেমো)', unit: 'লেবার চার্জ', isDemoPrice: true },
      ],
      startingPrice: 450,
      isDemoPrice: true,
      estimatedDuration: '১–১.৫ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial', 'New Construction'],
      benefits: ['দরজার ক্ষতি ছাড়াই কাজ', 'দ্রুত রেসপন্স', '৫ দিনের সার্ভিস গ্যারান্টি'],
      faqs: standardFaqs('ডোর লক রিপেয়ার'),
      icon: 'lock',
      illustrationType: 'lock',
      skillTags: ['ডোর লক', 'হ্যান্ডিম্যান'],
      featured: false,
      isDraftContent: true,
      displayOrder: 5,
    },
    {
      category: c1,
      name: 'উইন্ডো ও গ্লাস লক রিপেয়ার',
      nameEn: 'Window & Glass Lock Repair',
      slug: 'window-glass-lock-repair',
      description:
        'Editable draft: Sliding window lock, Thai aluminium latch, roller, and tempered glass door lock repair and adjustment.',
      descriptionBn:
        'খসড়া বিবরণ: থাই অ্যালুমিনিয়াম জানালার লক, হুইল/চাকা এবং গ্লাস ডোরের ফ্লোর স্প্রিং ও লক মেরামত।',
      tasks: [
        { title: 'Thai Window Lock & Wheel Repair', titleBn: 'থাই জানালা লক ও চাকা মেরামত', description: 'জ্যাম জানালা মসৃণ করা ও লক প্রতিস্থাপন।' },
        { title: 'Glass Door Lock & Hinge Alignment', titleBn: 'গ্লাস ডোর লক ও হিঞ্জ অ্যালাইনমেন্ট', description: 'গ্লাস দরজার লক ও ক্লোজার ঠিক করা।' },
      ],
      pricingItems: [
        { name: 'Window Lock Replacement (Labor)', nameBn: 'উইন্ডো লক রিপ্লেসমেন্ট (লেবার)', priceAmount: 350, priceLabel: '৳৩৫০ থেকে (ডেমো)', unit: 'প্রতি জানালা', isDemoPrice: true },
      ],
      startingPrice: 350,
      isDemoPrice: true,
      estimatedDuration: '১–২ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial'],
      benefits: ['থাই ও গ্লাস বিশেষজ্ঞ মিস্ত্রি', 'নির্ভুল ফিটিং', '৫ দিনের সার্ভিস গ্যারান্টি'],
      faqs: standardFaqs('উইন্ডো ও গ্লাস লক রিপেয়ার'),
      icon: 'key-round',
      illustrationType: 'window-lock',
      skillTags: ['থাই অ্যালুমিনিয়াম', 'গ্লাস ও লক'],
      featured: false,
      isDraftContent: true,
      displayOrder: 6,
    },
    {
      category: c1,
      name: 'গ্লাস ইনস্টলেশন ও রিপেয়ার',
      nameEn: 'Glass Installation & Repair',
      slug: 'glass-installation-repair',
      description:
        'Editable draft: Broken window glass replacement, mirror mounting, shower enclosure glass repair, and silicone sealing.',
      descriptionBn:
        'খসড়া বিবরণ: ভেঙে যাওয়া জানালার গ্লাস বদলানো, টেম্পার্ড গ্লাস মেরামত, আয়না বসানো ও সিলিকন সিলিং কাজ।',
      tasks: [
        { title: 'Broken Glass Replacement', titleBn: 'ভাঙা গ্লাস পরিবর্তন', description: 'মাপ অনুযায়ী ক্লিয়ার, ফ্রস্টেড বা টেম্পার্ড গ্লাস স্থাপন।' },
        { title: 'Silicone Sealing & Mirror Mounting', titleBn: 'সিলিকন সিলিং ও মিরর ফিটিং', description: 'পানি লিকেজ রোধে সিলিকন সিলিং।' },
      ],
      pricingItems: [
        { name: 'Glass Repair / Replacement Visit', nameBn: 'গ্লাস মেরামত ও ফিটিং (লেবার)', priceAmount: 500, priceLabel: '৳৫০০ থেকে (ডেমো)', unit: 'কাজের পরিধি অনুযায়ী', isDemoPrice: true },
      ],
      startingPrice: 500,
      isDemoPrice: true,
      estimatedDuration: '১.৫–৩ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial', 'New Construction'],
      benefits: ['সতর্ক হ্যান্ডলিং', 'সঠিক মেজারমেন্ট', '৫ দিনের সার্ভিস গ্যারান্টি'],
      faqs: standardFaqs('গ্লাস ইনস্টলেশন ও রিপেয়ার'),
      icon: 'layers',
      illustrationType: 'glass',
      skillTags: ['গ্লাস', 'থাই অ্যালুমিনিয়াম'],
      featured: false,
      isDraftContent: true,
      displayOrder: 7,
    },
    {
      category: c1,
      name: 'প্লাম্বিং ও ওয়াটার লাইন রিপেয়ার',
      nameEn: 'Plumbing & Water Line Repair',
      slug: 'plumbing-water-line-repair',
      description:
        'Editable draft: Pipe leakage repair, blocked drain clearing, water motor line check, and concealed/exposed pipeline repair.',
      descriptionBn:
        'খসড়া বিবরণ: পানির পাইপ লিকেজ মেরামত, ড্রেন ব্লক পরিষ্কার, মোটর লাইন ও কনসিলড/এক্সপোজড ওয়াটার লাইনের দ্রুত সমাধান।',
      tasks: [
        { title: 'Water Pipe Leakage Repair', titleBn: 'পানির পাইপ লিকেজ মেরামত', description: 'uPVC, CPVC ও GI পাইপের জয়েন্ট ও লিকেজ ঠিক করা।' },
        { title: 'Drain & Blockage Clearing', titleBn: 'ড্রেন ও পাইপলাইন ব্লক পরিষ্কার', description: 'বাথরুম, কিচেন ও ফ্লোর ড্রেনের জট খোলা।' },
      ],
      pricingItems: [
        { name: 'Pipe Leakage Repair', nameBn: 'পাইপ লিকেজ মেরামত', priceAmount: 400, priceLabel: '৳৪০০ থেকে (ডেমো)', unit: 'লেবার চার্জ', isDemoPrice: true },
        { name: 'Drain Blockage Clearing', nameBn: 'ড্রেন ব্লকেজ ক্লিয়ারিং', priceAmount: 500, priceLabel: '৳৫০০ থেকে (ডেমো)', unit: 'প্রতি লাইন', isDemoPrice: true },
      ],
      startingPrice: 400,
      isDemoPrice: true,
      estimatedDuration: '১–২.৫ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial'],
      benefits: ['অভিজ্ঞ প্লাম্বার', 'কম সময়ে লিকেজ সমাধান', '৫ দিনের সার্ভিস গ্যারান্টি'],
      faqs: standardFaqs('প্লাম্বিং ও ওয়াটার লাইন'),
      icon: 'droplets',
      illustrationType: 'plumbing',
      skillTags: ['প্লাম্বিং', 'ওয়াটার লাইন'],
      featured: true,
      isDraftContent: true,
      displayOrder: 8,
    },
    {
      category: c1,
      name: 'স্যানিটারি ফিটিংস ইনস্টলেশন ও রিপেয়ার',
      nameEn: 'Sanitary Fittings Installation & Repair',
      slug: 'sanitary-fittings-installation-repair',
      description:
        'Editable draft: Commode, flush tank, shower mixer, hand shower, and bathroom accessory installation and repair.',
      descriptionBn:
        'খসড়া বিবরণ: কমোড, ফ্ল্যাশ ট্যাংক, শাওয়ার মিক্সার, পুশ শাওয়ার ও বাথরুম এক্সেসরিজ ইনস্টলেশন ও মেরামত।',
      tasks: [
        { title: 'Commode & Flush Tank Repair', titleBn: 'কমোড ও ফ্ল্যাশ ট্যাংক মেরামত', description: 'ফ্ল্যাশ লিকেজ, ইনলেট ভালভ ও সিট কভার পরিবর্তন।' },
        { title: 'Shower & Bathroom Accessories Fitting', titleBn: 'শাওয়ার ও বাথরুম ফিটিংস বসানো', description: 'শাওয়ার সেট, অ্যাঙ্গেল স্টপ কক ও হোল্ডার স্থাপন।' },
      ],
      pricingItems: [
        { name: 'Flush Tank / Commode Repair', nameBn: 'ফ্ল্যাশ ট্যাংক / কমোড মেরামত', priceAmount: 450, priceLabel: '৳৪৫০ থেকে (ডেমো)', unit: 'লেবার চার্জ', isDemoPrice: true },
        { name: 'New Commode Installation', nameBn: 'নতুন কমোড ইনস্টলেশন', priceAmount: 1200, priceLabel: '৳১,২০০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
      ],
      startingPrice: 450,
      isDemoPrice: true,
      estimatedDuration: '১–৩ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial', 'New Construction'],
      benefits: ['সঠিক ওয়াটারপ্রুফ সিলিং', 'দক্ষ স্যানিটারি মিস্ত্রি', '৫ দিনের সার্ভিস গ্যারান্টি'],
      faqs: standardFaqs('স্যানিটারি ফিটিংস'),
      icon: 'bath',
      illustrationType: 'sanitary',
      skillTags: ['প্লাম্বিং', 'স্যানিটারি'],
      featured: false,
      isDraftContent: true,
      displayOrder: 9,
    },
    {
      category: c1,
      name: 'বেসিন, কল ও পাইপলাইন রিপেয়ার',
      nameEn: 'Basin, Faucet & Pipeline Repair',
      slug: 'basin-faucet-pipeline-repair',
      description:
        'Editable draft: Basin installation, sink waste pipe replacement, tap/bibcock change, and mixer faucet repair.',
      descriptionBn:
        'খসড়া বিবরণ: বেসিন ও কিচেন সিংক বসানো, ট্যাপ বা কল পরিবর্তন, ওয়েস্ট পাইপ লিকেজ মেরামত এবং মিক্সার কল সার্ভিসিং।',
      tasks: [
        { title: 'Tap / Faucet Replacement', titleBn: 'কল ও মিক্সার ট্যাপ পরিবর্তন', description: 'পানি পড়া বন্ধ করা ও নতুন ট্যাপ লাগানো।' },
        { title: 'Basin & Sink Waste Line Repair', titleBn: 'বেসিন ও সিংক পাইপ মেরামত', description: 'সিফন ও ড্রেন পাইপ পরিবর্তন।' },
      ],
      pricingItems: [
        { name: 'Tap / Bibcock Replacement', nameBn: 'ট্যাপ বা কল পরিবর্তন', priceAmount: 300, priceLabel: '৳৩০০ থেকে (ডেমো)', unit: 'প্রতি কল', isDemoPrice: true },
        { name: 'Basin Installation', nameBn: 'বেসিন ইনস্টলেশন', priceAmount: 800, priceLabel: '৳৮০০ থেকে (ডেমো)', unit: 'প্রতি বেসিন', isDemoPrice: true },
      ],
      startingPrice: 300,
      isDemoPrice: true,
      estimatedDuration: '৪৫–৯০ মিনিট',
      propertyTypes: ['Residential', 'Commercial'],
      benefits: ['দ্রুত সমাধান', 'লিকেজ-মুক্ত ফিটিং', '৫ দিনের সার্ভিস গ্যারান্টি'],
      faqs: standardFaqs('বেসিন ও কল রিপেয়ার'),
      icon: 'pipette',
      illustrationType: 'faucet',
      skillTags: ['প্লাম্বিং', 'স্যানিটারি'],
      featured: false,
      isDraftContent: true,
      displayOrder: 10,
    },
    {
      category: c1,
      name: 'ওয়াটার পিউরিফায়ার ইনস্টলেশন ও সার্ভিসিং',
      nameEn: 'Water Purifier Installation, Servicing & Maintenance',
      slug: 'water-purifier-installation-servicing-maintenance',
      description:
        'Editable draft: RO/UV water purifier installation, cartridge & membrane replacement, TDS testing, and regular maintenance.',
      descriptionBn:
        'খসড়া বিবরণ: RO ও UV ওয়াটার পিউরিফায়ার ইনস্টলেশন, ফিল্টার কার্টিজ ও মেমব্রেন পরিবর্তন এবং নিয়মিত রক্ষণাবেক্ষণ।',
      tasks: [
        { title: 'Purifier Installation & Relocation', titleBn: 'পিউরিফায়ার ইনস্টলেশন ও স্থানান্তর', description: 'দেয়ালে মাউন্টিং ও ইনলেট-আউটলেট সংযোগ।' },
        { title: 'Filter Cartridge & Servicing', titleBn: 'ফিল্টার পরিবর্তন ও সার্ভিসিং', description: 'সেডিমেন্ট, কার্বন ও RO মেমব্রেন চেকআপ ও পরিবর্তন।' },
      ],
      pricingItems: [
        { name: 'Water Purifier Installation', nameBn: 'ওয়াটার পিউরিফায়ার ইনস্টলেশন', priceAmount: 650, priceLabel: '৳৬৫০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
        { name: 'Routine Purifier Servicing (Labor)', nameBn: 'রুটিন সার্ভিসিং (লেবার)', priceAmount: 450, priceLabel: '৳৪৫০ থেকে (ডেমো)', unit: 'প্রতি সার্ভিস', isDemoPrice: true },
      ],
      startingPrice: 450,
      isDemoPrice: true,
      estimatedDuration: '১–১.৫ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial'],
      benefits: ['স্বাস্থ্যসম্মত বিশুদ্ধ পানির নিশ্চয়তা', 'দক্ষ টেকনিশিয়ান', '৫ দিনের সার্ভিস গ্যারান্টি'],
      faqs: standardFaqs('ওয়াটার পিউরিফায়ার সার্ভিসিং'),
      icon: 'filter',
      illustrationType: 'purifier',
      skillTags: ['ওয়াটার পিউরিফায়ার', 'প্লাম্বিং'],
      featured: false,
      isDraftContent: true,
      displayOrder: 11,
    },

    // ================= CATEGORY 02: PROPERTY MAINTENANCE & SUPPORT =================
    {
      category: c2,
      name: 'রেসিডেনশিয়াল ও কমার্শিয়াল ক্লিনিং',
      nameEn: 'Residential & Commercial Cleaning',
      slug: 'residential-commercial-cleaning',
      description:
        'Editable draft: Deep cleaning for apartments, houses, offices, kitchens, washrooms, water tanks, and post-renovation spaces.',
      descriptionBn:
        'খসড়া বিবরণ: বাসা, অফিস, কিচেন, ওয়াশরুম, ওয়াটার ট্যাংক এবং রেনোভেশন-পরবর্তী ডিপ ক্লিনিং সেবা।',
      tasks: [
        { title: 'Full Home / Office Deep Cleaning', titleBn: 'হোম ও অফিস ডিপ ক্লিনিং', description: 'ফ্লোর, জানালা, ফার্নিচার ও সারফেস পরিষ্কার ও জীবাণুমুক্তকরণ।' },
        { title: 'Kitchen, Bathroom & Tank Cleaning', titleBn: 'কিচেন, বাথরুম ও পানির ট্যাংক ক্লিনিং', description: 'দাগ, তেল-চিটচিটে ভাব ও শ্যাওলা পরিষ্কার।' },
      ],
      pricingItems: [
        { name: 'Kitchen / Washroom Deep Clean', nameBn: 'কিচেন / ওয়াশরুম ডিপ ক্লিন', priceAmount: 1200, priceLabel: '৳১,২০০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
        { name: 'Full Apartment Deep Cleaning', nameBn: 'সম্পূর্ণ ফ্ল্যাট ডিপ ক্লিনিং', priceAmount: 3500, priceLabel: '৳৩,৫০০ থেকে (ডেমো)', unit: 'আয়তন অনুযায়ী', isDemoPrice: true },
      ],
      startingPrice: 1200,
      isDemoPrice: true,
      estimatedDuration: '৩–৬ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial', 'New Construction'],
      benefits: ['প্রশিক্ষিত ক্লিনিং টিম', 'পরিচ্ছন্ন ও স্বাস্থ্যকর পরিবেশ', 'বাসা ও অফিসের উপযোগী প্যাকেজ'],
      faqs: standardFaqs('ডিপ ক্লিনিং'),
      icon: 'sparkles',
      illustrationType: 'cleaning',
      skillTags: ['ক্লিনিং', 'প্রপার্টি সাপোর্ট'],
      featured: true,
      isDraftContent: true,
      displayOrder: 12,
    },
    {
      category: c2,
      name: 'হোম ও অফিস রিলোকেশন সার্ভিস',
      nameEn: 'Home & Office Relocation Services',
      slug: 'home-office-relocation-services',
      description:
        'Editable draft: Safe packing, furniture disassembly/reassembly, loading, transport coordination, and unpacking for home or office shifting.',
      descriptionBn:
        'খসড়া বিবরণ: বাসা ও অফিস পরিবর্তনের জন্য নিরাপদ প্যাকিং, ফার্নিচার খোলা ও সেট করা, লোডিং ও আনলোডিং সমন্বয় সেবা।',
      tasks: [
        { title: 'Packing & Protective Wrapping', titleBn: 'নিরাপদ প্যাকিং ও র‍্যাপিং', description: 'ভঙ্গুর ও ভারী আসবাবের সুরক্ষিত প্যাকিং।' },
        { title: 'Furniture & Appliance Disassembly', titleBn: 'ফার্নিচার ও যন্ত্রপাতি খোলা-লাগানো', description: 'খাট, আলমারি, এসি ও ওয়াশিং মেশিন রিলোকেশন সাপোর্ট।' },
      ],
      pricingItems: [
        { name: '1-BHK / Studio Shifting Support', nameBn: 'ছোট বাসা / স্টুডিও শিফটিং', priceAmount: 4500, priceLabel: '৳৪,৫০০ থেকে (ডেমো)', unit: 'দূরত্ব ও মালামাল অনুযায়ী', isDemoPrice: true },
        { name: 'Office Relocation Assessment', nameBn: 'অফিস রিলোকেশন (কাস্টম কোট)', priceAmount: 8000, priceLabel: '৳৮,০০০ থেকে (ডেমো)', unit: 'পরিদর্শন সাপেক্ষে', isDemoPrice: true },
      ],
      startingPrice: 4500,
      isDemoPrice: true,
      estimatedDuration: '৪–৮ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial'],
      benefits: ['একই সাথে মিস্ত্রি ও শিফটিং সাপোর্ট', 'মালামালের যত্নশীল হ্যান্ডলিং'],
      faqs: standardFaqs('হোম ও অফিস রিলোকেশন'),
      icon: 'truck',
      illustrationType: 'shifting',
      skillTags: ['শিফটিং', 'রিলোকেশন', 'হ্যান্ডিম্যান'],
      featured: false,
      isDraftContent: true,
      displayOrder: 13,
    },
    {
      category: c2,
      name: 'ইনটেরিয়র ও এক্সটেরিয়র ওয়াল পেইন্টিং',
      nameEn: 'Interior & Exterior Wall Painting',
      slug: 'interior-exterior-wall-painting',
      description:
        'Editable draft: Plastic paint, distemper, damp wall treatment, putty finishing, and weather-coat exterior wall painting.',
      descriptionBn:
        'খসড়া বিবরণ: বাসা ও অফিসের অভ্যন্তরীণ ও বাহ্যিক দেয়ালে ড্যাম্প ট্রিটমেন্ট, পুটিং, প্লাস্টিক পেইন্ট ও ওয়েদার কোট রঙের কাজ।',
      tasks: [
        { title: 'Surface Preparation & Damp Treatment', titleBn: 'সারফেস প্রস্তুতি ও ড্যাম্প ট্রিটমেন্ট', description: 'দেয়ালের ফাটল, স্যাঁতসেঁতে ভাব ও সিলার প্রাইমিং।' },
        { title: 'Plastic, Luxury & Weather Coat Painting', titleBn: 'প্লাস্টিক ও ওয়েদার কোট পেইন্টিং', description: 'পরিচ্ছন্ন ফিনিশিং ও রঙের টেকসই প্রলেপ।' },
      ],
      pricingItems: [
        { name: 'Per Sq. Ft. Labor Estimate', nameBn: 'প্রতি বর্গফুট রঙের কাজ (ডেমো)', priceAmount: 18, priceLabel: '৳১৮/বর্গফুট থেকে (ডেমো)', unit: 'প্রতি বর্গফুট', isDemoPrice: true },
        { name: 'Single Room Repainting', nameBn: 'সিঙ্গেল রুম রিপেইন্টিং', priceAmount: 2800, priceLabel: '৳২,৮০০ থেকে (ডেমো)', unit: 'রুমের সাইজ অনুযায়ী', isDemoPrice: true },
      ],
      startingPrice: 1800,
      isDemoPrice: true,
      estimatedDuration: '১–৪ দিন',
      propertyTypes: ['Residential', 'Commercial'],
      benefits: ['পরিপাটি কভারিং ও পরিষ্কার হস্তান্তর', 'অভিজ্ঞ পেইন্টার টিম'],
      faqs: standardFaqs('ওয়াল পেইন্টিং'),
      icon: 'paintbrush',
      illustrationType: 'painting',
      skillTags: ['রং ও পেইন্টিং', 'ইনটেরিয়র'],
      featured: true,
      isDraftContent: true,
      displayOrder: 14,
    },
    {
      category: c2,
      name: 'ইনটেরিয়র ডেকোরেশন ও রেনোভেশন',
      nameEn: 'Interior Decoration & Renovation',
      slug: 'interior-decoration-renovation',
      description:
        'Editable draft: False ceiling, wall paneling, kitchen cabinet updates, partition works, and functional space renovation.',
      descriptionBn:
        'খসড়া বিবরণ: ফলস সিলিং, ওয়াল প্যানেলিং, কিচেন ক্যাবিনেট আপগ্রেড, অফিস পার্টিশন ও প্রপার্টি রেনোভেশন সলিউশন।',
      tasks: [
        { title: 'Gypsum False Ceiling & Lighting', titleBn: 'জিপসাম ফলস সিলিং ও লাইটিং', description: 'আধুনিক সিলিং ডিজাইন ও কনসিলড লাইট স্থাপন।' },
        { title: 'Cabinetry, Partition & Remodeling', titleBn: 'ক্যাবিনেট, পার্টিশন ও রিমডেলিং', description: 'কাঠ, বোর্ড ও অ্যালুমিনিয়াম পার্টিশন রেনোভেশন।' },
      ],
      pricingItems: [
        { name: 'On-Site Renovation Survey', nameBn: 'সাইট পরিদর্শন ও ডিজাইন এস্টিমেট', priceAmount: 500, priceLabel: '৳৫০০ (ডেমো)', unit: 'প্রজেক্ট সমন্বয়যোগ্য', isDemoPrice: true },
      ],
      startingPrice: 500,
      isDemoPrice: true,
      estimatedDuration: 'প্রজেক্টের পরিধি অনুযায়ী',
      propertyTypes: ['Residential', 'Commercial'],
      benefits: ['ডিজাইন ও কারিগরি কাজের সমন্বয়', 'পরিকল্পিত টাইমলাইন'],
      faqs: standardFaqs('ইনটেরিয়র ও রেনোভেশন'),
      icon: 'layout-grid',
      illustrationType: 'renovation',
      skillTags: ['ইনটেরিয়র', 'রেনোভেশন', 'কার্পেন্ট্রি'],
      featured: false,
      isDraftContent: true,
      displayOrder: 15,
    },
    {
      category: c2,
      name: 'জেনারেল রিপেয়ার ও প্রপার্টি মেইনটেন্যান্স',
      nameEn: 'General Repairs & Property Maintenance',
      slug: 'general-repairs-property-maintenance',
      description:
        'Editable draft: Scheduled preventive maintenance, handyman fixes, hardware tightening, and multi-trade support for homes and commercial buildings.',
      descriptionBn:
        'খসড়া বিবরণ: ফ্ল্যাট, অ্যাপার্টমেন্ট ও অফিসের নিয়মিত প্রিভেন্টিভ মেইনটেন্যান্স এবং ছোট-বড় সকল হ্যান্ডিম্যান মেরামত কাজ।',
      tasks: [
        { title: 'Preventive Inspection & Multi-Trade Fixes', titleBn: 'প্রিভেন্টিভ ইন্সপেকশন ও মেরামত', description: 'একই ভিজিটে ইলেকট্রিক্যাল, প্লাম্বিং ও হার্ডওয়্যার চেকআপ।' },
        { title: 'Doors, Hinges & Curtain Fitting', titleBn: 'দরজা, হিঞ্জ ও পর্দা ফিটিং', description: 'ড্রিলিং, শেলফ মাউন্টিং ও ফার্নিচার ফিক্সিং।' },
      ],
      pricingItems: [
        { name: 'General Handyman Visit', nameBn: 'জেনারেল মেইনটেন্যান্স ভিজিট', priceAmount: 500, priceLabel: '৳৫০০ থেকে (ডেমো)', unit: 'প্রাথমিক লেবার', isDemoPrice: true },
      ],
      startingPrice: 500,
      isDemoPrice: true,
      estimatedDuration: '১–৩ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial'],
      benefits: ['একই টিমে একাধিক কাজের সুবিধা', 'কমার্শিয়াল ও রেসিডেনশিয়াল সাপোর্ট'],
      faqs: standardFaqs('প্রপার্টি মেইনটেন্যান্স'),
      icon: 'hammer',
      illustrationType: 'maintenance',
      skillTags: ['হ্যান্ডিম্যান', 'মেইনটেন্যান্স', 'কার্পেন্ট্রি'],
      featured: false,
      isDraftContent: true,
      displayOrder: 16,
    },
    {
      category: c2,
      name: 'টেকনিক্যাল সাপোর্ট সার্ভিস',
      nameEn: 'Technical Support Services',
      slug: 'technical-support-services',
      description:
        'Editable draft: CCTV mounting, TV wall mount, intercom/network cabling, geyser & appliance technical setup for offices and homes.',
      descriptionBn:
        'খসড়া বিবরণ: সিসিটিভি ক্যামেরা সেটআপ, টিভি ওয়াল মাউন্ট, গিজার, ইন্টারকম ও অফিসিয়াল টেকনিক্যাল ইকুইপমেন্ট সাপোর্ট।',
      tasks: [
        { title: 'TV Mount, Geyser & Appliance Setup', titleBn: 'টিভি মাউন্ট, গিজার ও অ্যাপ্লায়েন্স সেটআপ', description: 'নিরাপদ দেয়াল ড্রিলিং ও পাওয়ার কানেকশন।' },
        { title: 'CCTV & Basic Network Cabling', titleBn: 'সিসিটিভি ও কেবলিং সাপোর্ট', description: 'ক্যামেরা মাউন্টিং ও ক্যাবল ম্যানেজমেন্ট।' },
      ],
      pricingItems: [
        { name: 'TV Wall Mounting / Geyser Setup', nameBn: 'টিভি মাউন্ট / গিজার সেটআপ', priceAmount: 600, priceLabel: '৳৬০০ থেকে (ডেমো)', unit: 'প্রতি ডিভাইস', isDemoPrice: true },
      ],
      startingPrice: 600,
      isDemoPrice: true,
      estimatedDuration: '১–২ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial', 'New Construction'],
      benefits: ['আধুনিক টুলস ব্যবহার', 'পরিপাটি ক্যাবলিং'],
      faqs: standardFaqs('টেকনিক্যাল সাপোর্ট'),
      icon: 'cpu',
      illustrationType: 'tech-support',
      skillTags: ['ইনস্টলেশন', 'টেকনিক্যাল সাপোর্ট', 'ইলেকট্রিক্যাল'],
      featured: false,
      isDraftContent: true,
      displayOrder: 17,
    },

    // ================= CATEGORY 03: NEW CONSTRUCTION & INSTALLATION =================
    {
      category: c3,
      name: 'ইলেকট্রিক্যাল ওয়্যারিং ও লাইন ইনস্টলেশন',
      nameEn: 'Electrical Wiring & Line Installation',
      slug: 'electrical-wiring-line-installation',
      description:
        'Editable draft: Complete concealed/surface wiring, main distribution board (MDB/SDB) setup, earthing, and load planning for new buildings.',
      descriptionBn:
        'খসড়া বিবরণ: নতুন নির্মাণাধীন ভবন, ফ্ল্যাট বা অফিসের সম্পূর্ণ ইলেকট্রিক্যাল ওয়্যারিং, এসডিবি-এমডিবি সেটআপ, আর্থিং ও লাইন ইনস্টলেশন।',
      tasks: [
        { title: 'Full Concealed & Conduit Wiring', titleBn: 'সম্পূর্ণ কনসিলড ও কন্ডুইট ওয়্যারিং', description: 'নিরাপদ কেবল সাইজিং ও ফেজ ব্যালেন্সিং।' },
        { title: 'Distribution Board & Earthing Setup', titleBn: 'ডিস্ট্রিবিউশন বোর্ড ও আর্থিং স্থাপন', description: 'মেইন প্যানেল ও সার্কিট প্রোটেকশন সেটআপ।' },
      ],
      pricingItems: [
        { name: 'New Point Wiring Estimate', nameBn: 'নতুন পয়েন্ট ওয়্যারিং (ডেমো)', priceAmount: 350, priceLabel: '৳৩৫০/পয়েন্ট থেকে (ডেমো)', unit: 'প্রতি পয়েন্ট', isDemoPrice: true },
      ],
      startingPrice: 350,
      isDemoPrice: true,
      estimatedDuration: 'প্রজেক্টের সাইজ অনুযায়ী',
      propertyTypes: ['New Construction', 'Commercial', 'Residential'],
      benefits: ['ইঞ্জিনিয়ারিং লেআউট অনুসরণ', 'নিরাপদ লোড ডিস্ট্রিবিউশন'],
      faqs: standardFaqs('নতুন ইলেকট্রিক্যাল ওয়্যারিং'),
      icon: 'cable',
      illustrationType: 'construction-electrical',
      skillTags: ['ইলেকট্রিক্যাল', 'ওয়্যারিং', 'কনস্ট্রাকশন'],
      featured: true,
      isDraftContent: true,
      displayOrder: 18,
    },
    {
      category: c3,
      name: 'প্লাম্বিং ও ওয়াটার সাপ্লাই লাইন ইনস্টলেশন',
      nameEn: 'Plumbing & Water Supply Line Installation',
      slug: 'plumbing-water-supply-line-installation',
      description:
        'Editable draft: Complete water supply, drainage, riser pipe, overhead tank connection, and sanitary rough-in for newly constructed properties.',
      descriptionBn:
        'খসড়া বিবরণ: নতুন ভবনের সম্পূর্ণ ওয়াটার সাপ্লাই, ড্রেইনেজ পাইপলাইন, ট্যাংক ও মোটর কানেকশন এবং স্যানিটারি রাফ-ইন ইনস্টলেশন।',
      tasks: [
        { title: 'Cold & Hot Water Pipeline Rough-In', titleBn: 'ঠান্ডা ও গরম পানির পাইপলাইন স্থাপন', description: 'প্রেসার টেস্টেড কনসিলড ও আউটলেট লাইন।' },
        { title: 'Sanitary & Drainage Line Setup', titleBn: 'স্যানিটারি ও ড্রেইনেজ লাইন সেটআপ', description: 'সঠিক স্লোপ ও রাইজার সংযোগ।' },
      ],
      pricingItems: [
        { name: 'Bathroom Full Plumbing Rough-In', nameBn: 'বাথরুম সম্পূর্ণ প্লাম্বিং ইনস্টলেশন (ডেমো)', priceAmount: 4500, priceLabel: '৳৪,৫০০ থেকে (ডেমো)', unit: 'প্রতি বাথরুম', isDemoPrice: true },
      ],
      startingPrice: 4500,
      isDemoPrice: true,
      estimatedDuration: 'প্রজেক্ট অনুযায়ী',
      propertyTypes: ['New Construction', 'Commercial'],
      benefits: ['প্রেসার টেস্ট সম্পন্ন লাইন', 'দীর্ঘস্থায়ী পাইপিং'],
      faqs: standardFaqs('নতুন প্লাম্বিং ইনস্টলেশন'),
      icon: 'wrench',
      illustrationType: 'construction-plumbing',
      skillTags: ['প্লাম্বিং', 'স্যানিটারি', 'কনস্ট্রাকশন'],
      featured: false,
      isDraftContent: true,
      displayOrder: 19,
    },
    {
      category: c3,
      name: 'স্টেইনলেস স্টিল (SS) ও থাই অ্যালুমিনিয়াম ওয়ার্কস',
      nameEn: 'Stainless Steel (SS) & Thai Aluminium Works',
      slug: 'ss-thai-aluminium-works',
      description:
        'Editable draft: Custom SS balcony/stair railings, safety grilles, Thai aluminium sliding windows, doors, and commercial partitions.',
      descriptionBn:
        'খসড়া বিবরণ: নতুন ফ্ল্যাট ও ভবনের স্টেইনলেস স্টিল (SS) সিঁড়ি ও বারান্দার রেলিং, থাই অ্যালুমিনিয়াম দরজা-জানালা ও পার্টিশন কাজ।',
      tasks: [
        { title: 'Thai Aluminium Window & Partition', titleBn: 'থাই অ্যালুমিনিয়াম জানালা ও পার্টিশন', description: 'স্লাইডিং জানালা, ক্যাসমেন্ট ও অফিস পার্টিশন তৈরি ও স্থাপন।' },
        { title: 'SS Railing & Safety Fabrication', titleBn: 'এসএস রেলিং ও গ্রিল ফ্যাব্রিকেশন', description: '৩০৪ গ্রেড বা স্ট্যান্ডার্ড এসএস রেলিং ওয়েল্ডিং ও পলিশিং।' },
      ],
      pricingItems: [
        { name: 'Thai / SS Fabrication Survey', nameBn: 'সাইট মেজারমেন্ট ও কোটেশন', priceAmount: 500, priceLabel: '৳৫০০ থেকে (ডেমো)', unit: 'সাইজ ও মেটেরিয়াল অনুযায়ী', isDemoPrice: true },
      ],
      startingPrice: 500,
      isDemoPrice: true,
      estimatedDuration: '৩–৭ দিন',
      propertyTypes: ['New Construction', 'Commercial', 'Residential'],
      benefits: ['নির্ভুল মেজারমেন্ট ও ফিনিশিং', 'টেকসই ফ্যাব্রিকেশন'],
      faqs: standardFaqs('এসএস ও থাই অ্যালুমিনিয়াম কাজ'),
      icon: 'shield',
      illustrationType: 'ss-aluminium',
      skillTags: ['থাই অ্যালুমিনিয়াম', 'এসএস ওয়ার্কস', 'কনস্ট্রাকশন'],
      featured: false,
      isDraftContent: true,
      displayOrder: 20,
    },
    {
      category: c3,
      name: 'গ্লাস ইনস্টলেশন ও ফিটিং',
      nameEn: 'Glass Installation & Fitting',
      slug: 'glass-installation-fitting',
      description:
        'Editable draft: Tempered glass doors, office glass partitions, shower cubicles, and facade glass fitting for new properties.',
      descriptionBn:
        'খসড়া বিবরণ: নতুন ভবন ও অফিসের টেম্পার্ড গ্লাস ডোর, গ্লাস পার্টিশন, শাওয়ার এনক্লোজার ও মিরর ফিটিং।',
      tasks: [
        { title: 'Tempered Glass Partition & Doors', titleBn: 'টেম্পার্ড গ্লাস পার্টিশন ও ডোর', description: 'ফ্লোর স্প্রিং, প্যাচ ফিটিং ও নিরাপদ মাউন্টিং।' },
        { title: 'Shower Enclosure & Mirror Fitting', titleBn: 'শাওয়ার গ্লাস ও মিরর ফিটিং', description: 'ওয়াটারপ্রুফ সিল ও স্টেইনলেস হার্ডওয়্যার ফিটিং।' },
      ],
      pricingItems: [
        { name: 'Glass Fitting Installation Visit', nameBn: 'গ্লাস ফিটিং ইনস্টলেশন (ডেমো)', priceAmount: 1500, priceLabel: '৳১,৫০০ থেকে (ডেমো)', unit: 'লেবার ও মেজারমেন্ট', isDemoPrice: true },
      ],
      startingPrice: 1500,
      isDemoPrice: true,
      estimatedDuration: '১–৩ দিন',
      propertyTypes: ['New Construction', 'Commercial', 'Residential'],
      benefits: ['আধুনিক ও নিখুঁত অ্যালাইনমেন্ট', 'দক্ষ গ্লাস টেকনিশিয়ান'],
      faqs: standardFaqs('গ্লাস ইনস্টলেশন'),
      icon: 'square',
      illustrationType: 'glass-fitting',
      skillTags: ['গ্লাস', 'থাই অ্যালুমিনিয়াম', 'কনস্ট্রাকশন'],
      featured: false,
      isDraftContent: true,
      displayOrder: 21,
    },
    {
      category: c3,
      name: 'নতুন ভবনের ইনটেরিয়র ও এক্সটেরিয়র পেইন্টিং',
      nameEn: 'Interior & Exterior Painting',
      slug: 'new-construction-interior-exterior-painting',
      description:
        'Editable draft: Complete new-wall priming, putty, sanding, interior plastic/luxury paint, and weather-resistant exterior painting.',
      descriptionBn:
        'খসড়া বিবরণ: নতুন নির্মিত ভবনের দেয়ালে সিলার, পুটিং, গ্রাইন্ডিং এবং ইনটেরিয়র ও এক্সটেরিয়র পূর্ণাঙ্গ পেইন্টিং।',
      tasks: [
        { title: 'New Wall Priming & Putty Finishing', titleBn: 'নতুন দেয়াল প্রাইমিং ও পুটিং ফিনিশিং', description: 'মসৃণ দেয়ালের জন্য ডাবল কোট পুটিং ও স্যান্ডিং।' },
        { title: 'Full Interior & Exterior Coating', titleBn: 'ইনটেরিয়র ও এক্সটেরিয়র কোট পেইন্টিং', description: 'স্থায়িত্ব ও রঙের উজ্জ্বলতা নিশ্চিত করা।' },
      ],
      pricingItems: [
        { name: 'New Wall Painting (Per Sq. Ft.)', nameBn: 'নতুন দেয়াল পেইন্টিং (ডেমো)', priceAmount: 22, priceLabel: '৳২২/বর্গফুট থেকে (ডেমো)', unit: 'প্রতি বর্গফুট', isDemoPrice: true },
      ],
      startingPrice: 2500,
      isDemoPrice: true,
      estimatedDuration: 'প্রজেক্টের সাইজ অনুযায়ী',
      propertyTypes: ['New Construction', 'Commercial', 'Residential'],
      benefits: ['নতুন প্লাস্টারের উপযোগী প্রসেস', 'দক্ষ পেইন্টিং টিম'],
      faqs: standardFaqs('নতুন ভবনের পেইন্টিং'),
      icon: 'paintbrush',
      illustrationType: 'new-painting',
      skillTags: ['রং ও পেইন্টিং', 'কনস্ট্রাকশন'],
      featured: false,
      isDraftContent: true,
      displayOrder: 22,
    },
    {
      category: c3,
      name: 'ইনটেরিয়র ডেকোরেশন ও ফিনিশিং',
      nameEn: 'Interior Decoration & Finishing',
      slug: 'interior-decoration-finishing',
      description:
        'Editable draft: Complete interior woodwork, wardrobes, modular kitchen cabinets, ceiling, and decorative lighting finishing for new apartments and offices.',
      descriptionBn:
        'খসড়া বিবরণ: নতুন ফ্ল্যাট ও অফিসের মডুলার কিচেন, ওয়াল ক্যাবিনেট, সিলিং, লাইটিং ও সম্পূর্ণ ইনটেরিয়র ফিনিশিং।',
      tasks: [
        { title: 'Modular Kitchen & Wardrobe Setup', titleBn: 'মডুলার কিচেন ও ওয়ারড্রোব স্থাপন', description: 'HPL/বোর্ড দিয়ে কাস্টম স্টোরেজ সলিউশন।' },
        { title: 'Ceiling, Lighting & Wall Finishing', titleBn: 'সিলিং, লাইটিং ও ওয়াল ফিনিশিং', description: 'হ্যান্ডওভারের জন্য চূড়ান্ত ফিনিশিং।' },
      ],
      pricingItems: [
        { name: 'Interior Finishing Consultation', nameBn: 'ইনটেরিয়র কনসালটেশন ও এস্টিমেট (ডেমো)', priceAmount: 1000, priceLabel: '৳১,০০০ (ডেমো)', unit: 'প্রজেক্ট অনুযায়ী', isDemoPrice: true },
      ],
      startingPrice: 1000,
      isDemoPrice: true,
      estimatedDuration: 'প্রজেক্ট অনুযায়ী',
      propertyTypes: ['New Construction', 'Commercial', 'Residential'],
      benefits: ['হ্যান্ডওভার-রেডি ফিনিশিং', 'সমন্বিত টিম'],
      faqs: standardFaqs('ইনটেরিয়র ফিনিশিং'),
      icon: 'sofa',
      illustrationType: 'interior-finishing',
      skillTags: ['ইনটেরিয়র', 'কার্পেন্ট্রি', 'কনস্ট্রাকশন'],
      featured: false,
      isDraftContent: true,
      displayOrder: 23,
    },
    {
      category: c3,
      name: 'অন্যান্য কনস্ট্রাকশন-রিলেটেড টেকনিক্যাল ওয়ার্কস',
      nameEn: 'Other Construction-Related Technical Works',
      slug: 'other-construction-technical-works',
      description:
        'Editable draft: Waterproofing, damp proofing, tile grouting, core cutting, AC piping concealment, and custom pre-handover technical works.',
      descriptionBn:
        'খসড়া বিবরণ: ছাদ ও বাথরুম ওয়াটারপ্রুফিং, টাইলস গ্রাউটিং, এসি কনসিলড পাইপিং ও হ্যান্ডওভার-পূর্ব কারিগরি সহায়তা।',
      tasks: [
        { title: 'Waterproofing & Damp Proofing', titleBn: 'ওয়াটারপ্রুফিং ও ড্যাম্প প্রুফিং', description: 'ছাদ, বাথরুম ও পানির ট্যাংকের লিকেজ প্রতিরোধ।' },
        { title: 'AC Concealed Piping & Technical Prep', titleBn: 'এসি কনসিলড পাইপিং ও টেকনিক্যাল প্রস্তুতি', description: 'প্লাস্টারের আগে বা হ্যান্ডওভারের সময় কারিগরি কাজ।' },
      ],
      pricingItems: [
        { name: 'Technical Site Inspection', nameBn: 'টেকনিক্যাল সাইট ইন্সপেকশন (ডেমো)', priceAmount: 600, priceLabel: '৳৬০০ (ডেমো)', unit: 'প্রতি ভিজিট', isDemoPrice: true },
      ],
      startingPrice: 600,
      isDemoPrice: true,
      estimatedDuration: 'কাজের ধরন অনুযায়ী',
      propertyTypes: ['New Construction', 'Commercial'],
      benefits: ['হ্যান্ডওভার-পূর্ব টেকনিক্যাল চেকলিস্ট', 'অভিজ্ঞ টিম'],
      faqs: standardFaqs('কনস্ট্রাকশন টেকনিক্যাল ওয়ার্কস'),
      icon: 'hard-hat',
      illustrationType: 'construction-tech',
      skillTags: ['কনস্ট্রাকশন', 'ওয়াটারপ্রুফিং', 'এসি সার্ভিস'],
      featured: false,
      isDraftContent: true,
      displayOrder: 24,
    },
  ];

  return services;
}

function buildTechniciansData(categoryMap) {
  const c1 = categoryMap['home-repair-care'];
  const c2 = categoryMap['property-maintenance-support'];
  const c3 = categoryMap['new-construction-installation'];

  return [
    {
      name: 'মো. সোহেল রানা',
      technicianId: 'RS-101',
      phone: '01700000101',
      skills: ['ইলেকট্রিক্যাল', 'ওয়্যারিং', 'ফল্ট রিপেয়ার', 'ইনস্টলেশন', 'কনস্ট্রাকশন'],
      serviceCategories: [c1, c3],
      experience: '৮ বছর',
      experienceYears: 8,
      serviceAreas: ['রামপুরা', 'বনশ্রী', 'বাড্ডা', 'খিলগাঁও'],
      joiningDate: new Date('2024-03-15'),
      availabilityStatus: 'Active',
      verificationStatus: 'Demo Profile',
      verificationNote: 'ডেমোনস্ট্রেশন নমুনা প্রোফাইল — প্রকৃত কর্মী যাচাইকরণ অফিসিয়াল নথিপত্রের মাধ্যমে করা হয়।',
      isSampleProfile: true,
      completedJobs: 142,
      bio: 'বাসা ও নতুন নির্মিত ভবনের ইলেকট্রিক্যাল ওয়্যারিং, ডিবি বক্স এবং ফল্ট ডায়াগনোসিসে অভিজ্ঞ (নমুনা প্রোফাইল)।',
    },
    {
      name: 'আব্দুল করিম',
      technicianId: 'RS-102',
      phone: '01700000102',
      skills: ['প্লাম্বিং', 'স্যানিটারি', 'ওয়াটার লাইন', 'ওয়াটার পিউরিফায়ার'],
      serviceCategories: [c1, c3],
      experience: '১০ বছর',
      experienceYears: 10,
      serviceAreas: ['বাড্ডা', 'গুলশান', 'রামপুরা', 'বনশ্রী'],
      joiningDate: new Date('2023-11-10'),
      availabilityStatus: 'Active',
      verificationStatus: 'Demo Profile',
      verificationNote: 'ডেমোনস্ট্রেশন নমুনা প্রোফাইল — প্রকৃত কর্মী যাচাইকরণ অফিসিয়াল নথিপত্রের মাধ্যমে করা হয়।',
      isSampleProfile: true,
      completedJobs: 189,
      bio: 'ওয়াটার সাপ্লাই লাইন, স্যানিটারি ফিটিংস ও লিকেজ মেরামত বিশেষজ্ঞ (নমুনা প্রোফাইল)।',
    },
    {
      name: 'রুবেল হোসেন',
      technicianId: 'RS-103',
      phone: '01700000103',
      skills: ['এসি সার্ভিস', 'এসি ইনস্টলেশন', 'কুলিং রিপেয়ার', 'রেফ্রিজারেটর', 'ফ্রিজার', 'কম্প্রেসর'],
      serviceCategories: [c1],
      experience: '৭ বছর',
      experienceYears: 7,
      serviceAreas: ['মিরপুর', 'উত্তরা', 'মোহাম্মদপুর', 'ধানমন্ডি'],
      joiningDate: new Date('2024-06-01'),
      availabilityStatus: 'Active',
      verificationStatus: 'Demo Profile',
      verificationNote: 'ডেমোনস্ট্রেশন নমুনা প্রোফাইল — প্রকৃত কর্মী যাচাইকরণ অফিসিয়াল নথিপত্রের মাধ্যমে করা হয়।',
      isSampleProfile: true,
      completedJobs: 164,
      bio: 'এসি, রেফ্রিজারেটর ও ডিপ ফ্রিজারের গ্যাস রিফিলিং, কম্প্রেসর ও কুলিং সমস্যার অভিজ্ঞ টেকনিশিয়ান (নমুনা প্রোফাইল)।',
    },
    {
      name: 'সাইফুল ইসলাম',
      technicianId: 'RS-104',
      phone: '01700000104',
      skills: ['রং ও পেইন্টিং', 'ইনটেরিয়র', 'রেনোভেশন', 'ওয়াটারপ্রুফিং'],
      serviceCategories: [c2, c3],
      experience: '১২ বছর',
      experienceYears: 12,
      serviceAreas: ['ধানমন্ডি', 'মোহাম্মদপুর', 'মতিঝিল', 'গুলশান'],
      joiningDate: new Date('2023-08-20'),
      availabilityStatus: 'Active',
      verificationStatus: 'Demo Profile',
      verificationNote: 'ডেমোনস্ট্রেশন নমুনা প্রোফাইল — প্রকৃত কর্মী যাচাইকরণ অফিসিয়াল নথিপত্রের মাধ্যমে করা হয়।',
      isSampleProfile: true,
      completedJobs: 98,
      bio: 'বাসা, অফিস ও নতুন প্রপার্টির ওয়াল পেইন্টিং, ড্যাম্প ট্রিটমেন্ট এবং ইনটেরিয়র ফিনিশিং কাজে অভিজ্ঞ (নমুনা প্রোফাইল)।',
    },
    {
      name: 'তানভীর আহমেদ',
      technicianId: 'RS-105',
      phone: '01700000105',
      skills: ['থাই অ্যালুমিনিয়াম', 'গ্লাস', 'গ্লাস ও লক', 'এসএস ওয়ার্কস', 'ডোর লক'],
      serviceCategories: [c1, c3],
      experience: '৯ বছর',
      experienceYears: 9,
      serviceAreas: ['উত্তরা', 'গুলশান', 'মিরপুর', 'বাড্ডা'],
      joiningDate: new Date('2024-01-12'),
      availabilityStatus: 'Active',
      verificationStatus: 'Demo Profile',
      verificationNote: 'ডেমোনস্ট্রেশন নমুনা প্রোফাইল — প্রকৃত কর্মী যাচাইকরণ অফিসিয়াল নথিপত্রের মাধ্যমে করা হয়।',
      isSampleProfile: true,
      completedJobs: 115,
      bio: 'থাই অ্যালুমিনিয়াম, গ্লাস ফিটিং, এসএস রেলিং এবং ডোর/উইন্ডো লক বিশেষজ্ঞ (নমুনা প্রোফাইল)।',
    },
    {
      name: 'মো. জসিম উদ্দিন',
      technicianId: 'RS-106',
      phone: '01700000106',
      skills: ['হ্যান্ডিম্যান', 'মেইনটেন্যান্স', 'কার্পেন্ট্রি', 'ডোর লক', 'গ্যাস স্টোভ', 'লিকেজ রিপেয়ার'],
      serviceCategories: [c1, c2],
      experience: '৬ বছর',
      experienceYears: 6,
      serviceAreas: ['মতিঝিল', 'খিলগাঁও', 'রামপুরা', 'বনশ্রী'],
      joiningDate: new Date('2024-09-05'),
      availabilityStatus: 'Active',
      verificationStatus: 'Demo Profile',
      verificationNote: 'ডেমোনস্ট্রেশন নমুনা প্রোফাইল — প্রকৃত কর্মী যাচাইকরণ অফিসিয়াল নথিপত্রের মাধ্যমে করা হয়।',
      isSampleProfile: true,
      completedJobs: 87,
      bio: 'দৈনন্দিন প্রপার্টি মেইনটেন্যান্স, ডোর লক, গ্যাস স্টোভ ও কাঠ-ফার্নিচার মেরামতে দক্ষ (নমুনা প্রোফাইল)।',
    },
    {
      name: 'রাশেদুল ইসলাম',
      technicianId: 'RS-107',
      phone: '01700000107',
      skills: ['ক্লিনিং', 'প্রপার্টি সাপোর্ট', 'শিফটিং', 'রিলোকেশন'],
      serviceCategories: [c2],
      experience: '৫ বছর',
      experienceYears: 5,
      serviceAreas: ['ধানমন্ডি', 'গুলশান', 'মোহাম্মদপুর', 'উত্তরা', 'রামপুরা'],
      joiningDate: new Date('2025-01-10'),
      availabilityStatus: 'Active',
      verificationStatus: 'Demo Profile',
      verificationNote: 'ডেমোনস্ট্রেশন নমুনা প্রোফাইল — প্রকৃত কর্মী যাচাইকরণ অফিসিয়াল নথিপত্রের মাধ্যমে করা হয়।',
      isSampleProfile: true,
      completedJobs: 76,
      bio: 'রেসিডেনশিয়াল ও কমার্শিয়াল ডিপ ক্লিনিং এবং রিলোকেশন সুপারভিশনে অভিজ্ঞ (নমুনা প্রোফাইল)।',
    },
    {
      name: 'কামরুল হাসান',
      technicianId: 'RS-108',
      phone: '01700000108',
      skills: ['এসি সার্ভিস', 'টেকনিক্যাল সাপোর্ট', 'ইনস্টলেশন', 'ইলেকট্রিক্যাল', 'কনস্ট্রাকশন'],
      serviceCategories: [c1, c2, c3],
      experience: '৯ বছর',
      experienceYears: 9,
      serviceAreas: ['মিরপুর', 'ধানমন্ডি', 'মতিঝিল', 'বাড্ডা'],
      joiningDate: new Date('2024-04-18'),
      availabilityStatus: 'Active',
      verificationStatus: 'Demo Profile',
      verificationNote: 'ডেমোনস্ট্রেশন নমুনা প্রোফাইল — প্রকৃত কর্মী যাচাইকরণ অফিসিয়াল নথিপত্রের মাধ্যমে করা হয়।',
      isSampleProfile: true,
      completedJobs: 131,
      bio: 'এসি, টেকনিক্যাল ইকুইপমেন্ট ও নির্মাণ-সম্পর্কিত ইলেকট্রিক্যাল কাজে অভিজ্ঞ (নমুনা প্রোফাইল)।',
    },
  ];
}

const DEFAULT_SETTINGS = {
  singletonKey: 'main',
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
      'প্রয়োজনীয় যন্ত্রাংশ বা উপকরণের (Replacement Parts/Materials) খরচ গ্রাহককে আলাদাভাবে বহন করতে হবে।',
      'টেকনিশিয়ানের যাতায়াত (ট্রান্সপোর্টেশন) খরচ গ্রাহকের দায়িত্বে থাকবে।',
      'গ্যারান্টি শুধুমাত্র মূল সার্ভিসের সময় রিপোর্ট করা একই সমস্যার পুনরাবৃত্তির ক্ষেত্রে প্রযোজ্য।',
      'দুর্ঘটনা, অপব্যবহার বা বাহ্যিক কোনো ক্ষতির কারণে সৃষ্ট সমস্যা এই গ্যারান্টির আওতাভুক্ত নয়।',
    ],
  },
};

async function seedCatalogIfEmpty() {
  const existingCatCount = await ServiceCategory.countDocuments();
  let categoryMap = {};

  if (existingCatCount === 0) {
    const insertedCats = await ServiceCategory.insertMany(CATEGORIES_DATA);
    for (const c of insertedCats) {
      categoryMap[c.slug] = c._id;
    }
  } else {
    const existingCats = await ServiceCategory.find({});
    for (const c of existingCats) {
      categoryMap[c.slug] = c._id;
    }
  }

  const existingSvcCount = await Service.countDocuments();
  if (existingSvcCount === 0) {
    const servicesData = buildServicesData(categoryMap);
    const createdServices = await Service.insertMany(servicesData);

    // Link related services within each category
    const byCategory = {};
    for (const svc of createdServices) {
      const catKey = String(svc.category);
      if (!byCategory[catKey]) byCategory[catKey] = [];
      byCategory[catKey].push(svc._id);
    }

    for (const svc of createdServices) {
      const peers = (byCategory[String(svc.category)] || [])
        .filter((id) => String(id) !== String(svc._id))
        .slice(0, 3);
      if (peers.length > 0) {
        await Service.findByIdAndUpdate(svc._id, { relatedServices: peers });
      }
    }
  }

  const existingTechCount = await Technician.countDocuments();
  if (existingTechCount === 0) {
    await Technician.insertMany(buildTechniciansData(categoryMap));
  }

  const existingSettings = await WebsiteSettings.findOne({ singletonKey: 'main' });
  if (!existingSettings) {
    await WebsiteSettings.create(DEFAULT_SETTINGS);
  }
}

async function seedAdminFromEnv({ name, email, password, role = 'super_admin' }) {
  if (!email || !password) {
    throw new Error('SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD are required to seed an admin account.');
  }
  const normalizedEmail = email.toLowerCase().trim();
  const existing = await Admin.findOne({ email: normalizedEmail });
  if (existing) {
    return { admin: existing, created: false };
  }
  const passwordHash = await bcrypt.hash(password, 12);
  const admin = await Admin.create({
    name: name || 'Rabbit Service Admin',
    email: normalizedEmail,
    passwordHash,
    role,
    active: true,
  });
  return { admin, created: true };
}

module.exports = {
  CATEGORIES_DATA,
  DEFAULT_SETTINGS,
  seedCatalogIfEmpty,
  seedAdminFromEnv,
};
