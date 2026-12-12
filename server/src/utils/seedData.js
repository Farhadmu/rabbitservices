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

  return [
    // ================= 01. HOME REPAIR & CARE (9 Services) =================
    {
      category: c1,
      name: 'এয়ার কন্ডিশনিং (AC) সার্ভিসিং ও রিপেয়ার',
      nameEn: 'Air Conditioning (AC) Servicing & Repair',
      slug: 'ac-servicing-repair',
      description:
        'Complete AC installation, removal, general servicing, gas refilling, cooling diagnostics, and electrical component repair.',
      descriptionBn:
        'বাসা ও অফিসের এসির ইনস্টলেশন ও রিমুভাল, জেনারেল সার্ভিসিং ও ক্লিনিং, গ্যাস রিফিলিং, লিকেজ মেরামত এবং কুলিং ও ইলেকট্রিক্যাল সমস্যার সমাধান।',
      tasks: [
        { title: 'AC Installation & Removal', titleBn: 'এসি ইনস্টলেশন ও রিমুভাল' },
        { title: 'General Servicing & Cleaning', titleBn: 'জেনারেল সার্ভিসিং ও ক্লিনিং' },
        { title: 'Gas Refilling & Leakage Repair', titleBn: 'গ্যাস রিফিলিং ও লিকেজ মেরামত' },
        { title: 'Cooling Problems & Fault Diagnosis', titleBn: 'কুলিং সমস্যা ও ফল্ট ডায়াগনোসিস' },
        { title: 'AC Electrical & Component Repair', titleBn: 'এসি ইলেকট্রিক্যাল ও কম্পোনেন্ট মেরামত' },
      ],
      pricingItems: [
        { name: 'General AC Servicing & Cleaning', nameBn: 'জেনারেল এসি সার্ভিসিং ও ক্লিনিং', priceAmount: 700, priceLabel: '৳৭০০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
        { name: 'AC Installation (Split)', nameBn: 'এসি ইনস্টলেশন (স্প্লিট)', priceAmount: 1500, priceLabel: '৳১,৫০০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
        { name: 'AC Removal / Uninstallation', nameBn: 'এসি রিমুভাল', priceAmount: 800, priceLabel: '৳৮০০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
        { name: 'Gas Refilling & Leakage Repair', nameBn: 'গ্যাস রিফিলিং ও লিকেজ মেরামত', priceAmount: 1800, priceLabel: '৳১,৮০০ থেকে (ডেমো)', unit: 'কাজের ধরন অনুযায়ী', isDemoPrice: true },
        { name: 'Cooling & Fault Diagnosis', nameBn: 'কুলিং ও ফল্ট ডায়াগনোসিস', priceAmount: 400, priceLabel: '৳৪০০ (ডেমো)', unit: 'প্রতি ভিজিট', isDemoPrice: true },
      ],
      startingPrice: 700,
      isDemoPrice: true,
      estimatedDuration: '১–৩ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial', 'New Construction'],
      benefits: ['দক্ষ এসি টেকনিশিয়ান', 'স্বচ্ছ ডেমো মূল্য তালিকা', '৫ দিনের ফ্রি সার্ভিস গ্যারান্টি'],
      faqs: standardFaqs('এসি সার্ভিসিং'),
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
        'Refrigerator & deep freezer servicing, cooling & temperature troubleshooting, gas refilling, leakage repair, compressor & electrical fault repair, and general maintenance.',
      descriptionBn:
        'সাধারণ ফ্রিজ ও ডিপ ফ্রিজারের সার্ভিসিং, কুলিং ও তাপমাত্রার সমস্যা, গ্যাস রিফিলিং, লিকেজ মেরামত, কম্প্রেসর ও ইলেকট্রিক্যাল ফল্ট সমাধান।',
      tasks: [
        { title: 'Refrigerator & Deep Freezer Servicing', titleBn: 'রেফ্রিজারেটর ও ডিপ ফ্রিজার সার্ভিসিং' },
        { title: 'Cooling & Temperature Problems', titleBn: 'কুলিং ও তাপমাত্রার সমস্যা সমাধান' },
        { title: 'Gas Refilling & Leakage Repair', titleBn: 'গ্যাস রিফিলিং ও লিকেজ মেরামত' },
        { title: 'Compressor & Electrical Fault Repair', titleBn: 'কম্প্রেসর ও ইলেকট্রিক্যাল ফল্ট মেরামত' },
        { title: 'General Maintenance', titleBn: 'জেনারেল মেইনটেন্যান্স' },
      ],
      pricingItems: [
        { name: 'Cooling & Temperature Diagnosis', nameBn: 'কুলিং ও টেম্পারেচার ডায়াগনোসিস', priceAmount: 400, priceLabel: '৳৪০০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
        { name: 'Gas Refilling & Leakage Repair', nameBn: 'গ্যাস রিফিলিং ও লিকেজ মেরামত', priceAmount: 1600, priceLabel: '৳১,৬০০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
        { name: 'Compressor / Electrical Repair (Labor)', nameBn: 'কম্প্রেসর ও ইলেকট্রিক্যাল মেরামত', priceAmount: 650, priceLabel: '৳৬৫০ থেকে (ডেমো)', unit: 'লেবার চার্জ', isDemoPrice: true },
      ],
      startingPrice: 400,
      isDemoPrice: true,
      estimatedDuration: '১–২.৫ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial'],
      benefits: ['অভিজ্ঞ ফ্রিজ টেকনিশিয়ান', 'নিরাপদ গ্যাস চার্জিং', '৫ দিনের ফ্রি সার্ভিস গ্যারান্টি'],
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
      name: 'ইলেকট্রিক্যাল সার্ভিসিং',
      nameEn: 'Electrical Servicing',
      slug: 'electrical-servicing',
      description:
        'Electrical line & wiring repair, switch/socket & circuit breaker installation, light/fan & fixture installation, short circuit diagnosis, DB & MCB repair, and maintenance.',
      descriptionBn:
        'ইলেকট্রিক্যাল লাইন ও ওয়্যারিং মেরামত, সুইচ, সকেট, সার্কিট ব্রেকার, লাইট ও ফ্যান ইনস্টলেশন, শর্ট সার্কিট ডায়াগনোসিস এবং ডিবি বক্স ও এমসিবি মেরামত।',
      tasks: [
        { title: 'Electrical Line & Wiring Repair', titleBn: 'ইলেকট্রিক্যাল লাইন ও ওয়্যারিং মেরামত' },
        { title: 'Switch, Socket & Circuit Breaker Installation', titleBn: 'সুইচ, সকেট ও সার্কিট ব্রেকার ইনস্টলেশন' },
        { title: 'Light, Fan & Electrical Fixture Installation', titleBn: 'লাইট, ফ্যান ও ইলেকট্রিক্যাল ফিক্সচার ইনস্টলেশন' },
        { title: 'Short Circuit & Power Fault Diagnosis', titleBn: 'শর্ট সার্কিট ও পাওয়ার ফল্ট ডায়াগনোসিস' },
        { title: 'Distribution Board (DB) & MCB Repair', titleBn: 'ডিস্ট্রিবিউশন বোর্ড (DB) ও MCB মেরামত' },
        { title: 'Electrical Connection & Maintenance', titleBn: 'ইলেকট্রিক্যাল সংযোগ ও রক্ষণাবেক্ষণ' },
      ],
      pricingItems: [
        { name: 'Switch / Socket / MCB Repair', nameBn: 'সুইচ, সকেট ও MCB মেরামত', priceAmount: 350, priceLabel: '৳৩৫০ থেকে (ডেমো)', unit: 'লেবার চার্জ', isDemoPrice: true },
        { name: 'Light / Ceiling Fan Installation', nameBn: 'লাইট বা সিলিং ফ্যান ইনস্টলেশন', priceAmount: 400, priceLabel: '৳৪০০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
        { name: 'Short Circuit & DB Box Diagnosis', nameBn: 'শর্ট সার্কিট ও ডিবি বক্স চেকআপ', priceAmount: 450, priceLabel: '৳৪৫০ থেকে (ডেমো)', unit: 'প্রতি ভিজিট', isDemoPrice: true },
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
      isDraftContent: false,
      displayOrder: 3,
    },
    {
      category: c1,
      name: 'গ্যাস স্টোভ সার্ভিসিং',
      nameEn: 'Gas Stove Servicing',
      slug: 'gas-stove-servicing',
      description:
        'Gas stove & burner cleaning, burner/ignition & knob repair, gas leakage inspection, gas pipe & regulator replacement, and stove installation & maintenance.',
      descriptionBn:
        'গ্যাস স্টোভ ও বার্নার ক্লিনিং, বার্নার, ইগনিশন ও নব মেরামত, গ্যাস লিকেজ পরীক্ষা, পাইপ ও রেগুলেটর পরিবর্তন এবং চুলা ইনস্টলেশন ও রক্ষণাবেক্ষণ।',
      tasks: [
        { title: 'Gas Stove & Burner Cleaning', titleBn: 'গ্যাস স্টোভ ও বার্নার ক্লিনিং' },
        { title: 'Burner, Ignition & Knob Repair', titleBn: 'বার্নার, ইগনিশন ও নব মেরামত' },
        { title: 'Gas Leakage Inspection', titleBn: 'গ্যাস লিকেজ পরীক্ষা' },
        { title: 'Gas Pipe & Regulator Replacement', titleBn: 'গ্যাস পাইপ ও রেগুলেটর পরিবর্তন' },
        { title: 'Stove Installation & Maintenance', titleBn: 'চুলা ইনস্টলেশন ও রক্ষণাবেক্ষণ' },
      ],
      pricingItems: [
        { name: 'Gas Stove & Burner Cleaning', nameBn: 'গ্যাস স্টোভ ও বার্নার ক্লিনিং', priceAmount: 400, priceLabel: '৳৪০০ থেকে (ডেমো)', unit: 'প্রতি চুলা', isDemoPrice: true },
        { name: 'Ignition, Leakage & Regulator Service', nameBn: 'ইগনিশন, লিকেজ ও রেগুলেটর সার্ভিস', priceAmount: 550, priceLabel: '৳৫৫০ থেকে (ডেমো)', unit: 'লেবার চার্জ', isDemoPrice: true },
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
      isDraftContent: false,
      displayOrder: 4,
    },
    {
      category: c1,
      name: 'ডোর লক রিপেয়ার, রিপ্লেসমেন্ট ও আনলকিং',
      nameEn: 'Door Lock Repair, Replacement & Unlocking',
      slug: 'door-lock-repair-replacement-unlocking',
      description:
        'Door lock repair & replacement, new lock installation, key & lock mechanism repair, and emergency door unlocking support.',
      descriptionBn:
        'দরজার লক মেরামত ও পরিবর্তন, নতুন লক ইনস্টলেশন, চাবি ও লক মেকানিজম মেরামত এবং জরুরি দরজা আনলকিং সেবা।',
      tasks: [
        { title: 'Door Lock Repair & Replacement', titleBn: 'ডোর লক মেরামত ও পরিবর্তন' },
        { title: 'Lock Installation', titleBn: 'নতুন লক ইনস্টলেশন' },
        { title: 'Key & Lock Mechanism Repair', titleBn: 'চাবি ও লক মেকানিজম মেরামত' },
        { title: 'Emergency Door Unlocking', titleBn: 'জরুরি দরজা আনলকিং' },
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
      isDraftContent: false,
      displayOrder: 5,
    },
    {
      category: c1,
      name: 'গ্লাস ইনস্টলেশন ও রিপেয়ার',
      nameEn: 'Glass Installation & Repair',
      slug: 'glass-installation-repair',
      description:
        'Glass door & window installation, window lock & sliding window lock repair, broken glass replacement, glass partition installation, and fitting/adjustment.',
      descriptionBn:
        'গ্লাস ডোর ও জানালা ইনস্টলেশন, উইন্ডো ও স্লাইডিং লক মেরামত, ভাঙা গ্লাস পরিবর্তন, গ্লাস পার্টিশন স্থাপন এবং গ্লাস ফিটিং ও অ্যাডজাস্টমেন্ট।',
      tasks: [
        { title: 'Glass Door & Window Installation', titleBn: 'গ্লাস ডোর ও জানালা ইনস্টলেশন' },
        { title: 'Window Lock Repair & Replacement', titleBn: 'উইন্ডো লক মেরামত ও পরিবর্তন' },
        { title: 'Sliding Window Lock Repair', titleBn: 'স্লাইডিং উইন্ডো লক মেরামত' },
        { title: 'Broken Glass Replacement', titleBn: 'ভাঙা গ্লাস পরিবর্তন' },
        { title: 'Glass Partition Installation', titleBn: 'গ্লাস পার্টিশন ইনস্টলেশন' },
        { title: 'Glass Fitting & Adjustment', titleBn: 'গ্লাস ফিটিং ও অ্যাডজাস্টমেন্ট' },
      ],
      pricingItems: [
        { name: 'Window / Sliding Lock Repair', nameBn: 'উইন্ডো / স্লাইডিং লক মেরামত', priceAmount: 350, priceLabel: '৳৩৫০ থেকে (ডেমো)', unit: 'প্রতি জানালা', isDemoPrice: true },
        { name: 'Broken Glass Replacement & Fitting', nameBn: 'ভাঙা গ্লাস পরিবর্তন ও ফিটিং', priceAmount: 550, priceLabel: '৳৫৫০ থেকে (ডেমো)', unit: 'লেবার চার্জ', isDemoPrice: true },
      ],
      startingPrice: 350,
      isDemoPrice: true,
      estimatedDuration: '১.৫–৩ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial', 'New Construction'],
      benefits: ['থাই ও গ্লাস বিশেষজ্ঞ মিস্ত্রি', 'নির্ভুল মেজারমেন্ট', '৫ দিনের সার্ভিস গ্যারান্টি'],
      faqs: standardFaqs('গ্লাস ইনস্টলেশন ও রিপেয়ার'),
      icon: 'layers',
      illustrationType: 'glass',
      skillTags: ['গ্লাস', 'থাই অ্যালুমিনিয়াম', 'গ্লাস ও লক'],
      featured: false,
      isDraftContent: false,
      displayOrder: 6,
    },
    {
      category: c1,
      name: 'প্লাম্বিং ও ওয়াটার লাইন রিপেয়ার',
      nameEn: 'Plumbing & Water Line Repair',
      slug: 'plumbing-water-line-repair',
      description:
        'Water pipe leakage repair, water line installation & replacement, tap/valve & pipe repair, water pressure & drainage problems, and bathroom & kitchen plumbing.',
      descriptionBn:
        'পানির পাইপ লিকেজ মেরামত, ওয়াটার লাইন ইনস্টলেশন ও পরিবর্তন, ট্যাপ, ভালভ ও পাইপ মেরামত, পানির প্রেসার ও ড্রেইনেজ সমস্যা এবং বাথরুম ও কিচেন প্লাম্বিং।',
      tasks: [
        { title: 'Water Pipe Leakage Repair', titleBn: 'পানির পাইপ লিকেজ মেরামত' },
        { title: 'Water Line Installation & Replacement', titleBn: 'ওয়াটার লাইন ইনস্টলেশন ও পরিবর্তন' },
        { title: 'Tap, Valve & Pipe Repair', titleBn: 'ট্যাপ, ভালভ ও পাইপ মেরামত' },
        { title: 'Water Pressure & Drainage Problems', titleBn: 'ওয়াটার প্রেসার ও ড্রেইনেজ সমস্যা সমাধান' },
        { title: 'Bathroom & Kitchen Plumbing', titleBn: 'বাথরুম ও কিচেন প্লাম্বিং' },
      ],
      pricingItems: [
        { name: 'Pipe Leakage & Tap Repair', nameBn: 'পাইপ লিকেজ ও ট্যাপ মেরামত', priceAmount: 400, priceLabel: '৳৪০০ থেকে (ডেমো)', unit: 'লেবার চার্জ', isDemoPrice: true },
        { name: 'Drainage & Pressure Troubleshooting', nameBn: 'ড্রেইনেজ ও প্রেসার সমস্যা সমাধান', priceAmount: 500, priceLabel: '৳৫০০ থেকে (ডেমো)', unit: 'প্রতি লাইন', isDemoPrice: true },
      ],
      startingPrice: 400,
      isDemoPrice: true,
      estimatedDuration: '১–২.৫ ঘণ্টা',
      propertyTypes: ['Residential', 'Commercial'],
      benefits: ['অভিজ্ঞ প্লাম্বার', 'দ্রুত লিকেজ সমাধান', '৫ দিনের সার্ভিস গ্যারান্টি'],
      faqs: standardFaqs('প্লাম্বিং ও ওয়াটার লাইন'),
      icon: 'droplets',
      illustrationType: 'plumbing',
      skillTags: ['প্লাম্বিং', 'ওয়াটার লাইন'],
      featured: true,
      isDraftContent: false,
      displayOrder: 7,
    },
    {
      category: c1,
      name: 'স্যানিটারি ফিটিংস ইনস্টলেশন ও রিপেয়ার',
      nameEn: 'Sanitary Fittings Installation & Repair',
      slug: 'sanitary-fittings-installation-repair',
      description:
        'Basin installation & replacement, commode/toilet repair & installation, shower & bathroom fittings, mixer tap installation, flush system repair, and drainage maintenance.',
      descriptionBn:
        'বেসিন ইনস্টলেশন ও পরিবর্তন, কমোড মেরামত ও স্থাপন, শাওয়ার ও মিক্সার ট্যাপ ফিটিংস, ফ্ল্যাশ সিস্টেম মেরামত, পাইপ লিকেজ ও ব্লকেজ সমাধান।',
      tasks: [
        { title: 'Basin Installation & Replacement', titleBn: 'বেসিন ইনস্টলেশন ও পরিবর্তন' },
        { title: 'Commode & Toilet Repair, Installation', titleBn: 'কমোড ও টয়লেট মেরামত ও ইনস্টলেশন' },
        { title: 'Shower & Bathroom Fittings Installation', titleBn: 'শাওয়ার ও বাথরুম ফিটিংস ইনস্টলেশন' },
        { title: 'Mixer & Shower Tap Installation', titleBn: 'মিক্সার ও শাওয়ার ট্যাপ ইনস্টলেশন' },
        { title: 'Pipe Leakage & Blockage Repair', titleBn: 'পাইপ লিকেজ ও ব্লকেজ মেরামত' },
        { title: 'Flush System Repair', titleBn: 'ফ্ল্যাশ সিস্টেম মেরামত' },
        { title: 'Sanitary Fixture Replacement', titleBn: 'স্যানিটারি ফিক্সচার পরিবর্তন' },
        { title: 'Drainage Pipeline Maintenance', titleBn: 'ড্রেইনেজ পাইপলাইন রক্ষণাবেক্ষণ' },
      ],
      pricingItems: [
        { name: 'Flush System / Mixer Tap Repair', nameBn: 'ফ্ল্যাশ সিস্টেম / মিক্সার ট্যাপ মেরামত', priceAmount: 450, priceLabel: '৳৪৫০ থেকে (ডেমো)', unit: 'লেবার চার্জ', isDemoPrice: true },
        { name: 'Basin / Commode Installation', nameBn: 'বেসিন / কমোড ইনস্টলেশন', priceAmount: 950, priceLabel: '৳৯৫০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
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
      isDraftContent: false,
      displayOrder: 8,
    },
    {
      category: c1,
      name: 'ওয়াটার পিউরিফায়ার ইনস্টলেশন, সার্ভিসিং ও মেইনটেন্যান্স',
      nameEn: 'Water Purifier Installation, Servicing & Maintenance',
      slug: 'water-purifier-installation-servicing-maintenance',
      description:
        'Water purifier installation, filter & cartridge replacement, water leakage inspection, water flow & purification troubleshooting, and regular maintenance.',
      descriptionBn:
        'ওয়াটার পিউরিফায়ার ইনস্টলেশন, ফিল্টার ও কার্টিজ পরিবর্তন, পানি লিকেজ পরীক্ষা, পানির প্রবাহ ও পিউরিফিকেশন সমস্যা সমাধান এবং নিয়মিত সার্ভিসিং।',
      tasks: [
        { title: 'Water Purifier Installation', titleBn: 'ওয়াটার পিউরিফায়ার ইনস্টলেশন' },
        { title: 'Filter & Cartridge Replacement', titleBn: 'ফিল্টার ও কার্টিজ পরিবর্তন' },
        { title: 'Water Leakage Inspection', titleBn: 'পানি লিকেজ পরীক্ষা' },
        { title: 'Water Flow & Purification Problems', titleBn: 'ওয়াটার ফ্লো ও পিউরিফিকেশন সমস্যা সমাধান' },
        { title: 'Regular Servicing & Maintenance', titleBn: 'নিয়মিত সার্ভিসিং ও রক্ষণাবেক্ষণ' },
      ],
      pricingItems: [
        { name: 'Water Purifier Installation', nameBn: 'ওয়াটার পিউরিফায়ার ইনস্টলেশন', priceAmount: 650, priceLabel: '৳৬৫০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
        { name: 'Filter Replacement & Servicing (Labor)', nameBn: 'ফিল্টার পরিবর্তন ও সার্ভিসিং (লেবার)', priceAmount: 450, priceLabel: '৳৪৫০ থেকে (ডেমো)', unit: 'প্রতি সার্ভিস', isDemoPrice: true },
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
      isDraftContent: false,
      displayOrder: 9,
    },

    // ================= 02. PROPERTY MAINTENANCE & SUPPORT (5 Services) =================
    {
      category: c2,
      name: 'রেসিডেনশিয়াল ও কমার্শিয়াল ক্লিনিং',
      nameEn: 'Residential & Commercial Cleaning',
      slug: 'residential-commercial-cleaning',
      description:
        'Complete home & office cleaning, kitchen & bathroom deep cleaning, floor/wall/window cleaning, sofa & carpet cleaning, and move-in/move-out cleaning.',
      descriptionBn:
        'সম্পূর্ণ বাসা ও অফিস ক্লিনিং, কিচেন ও বাথরুম ডিপ ক্লিনিং, ফ্লোর, দেয়াল ও জানালা পরিষ্কার, সোফা ও কার্পেট ক্লিনিং এবং মুভ-ইন/মুভ-আউট ক্লিনিং।',
      tasks: [
        { title: 'Complete Home & Office Cleaning', titleBn: 'সম্পূর্ণ হোম ও অফিস ক্লিনিং' },
        { title: 'Kitchen & Bathroom Deep Cleaning', titleBn: 'কিচেন ও বাথরুম ডিপ ক্লিনিং' },
        { title: 'Floor, Wall & Window Cleaning', titleBn: 'ফ্লোর, ওয়াল ও জানালা ক্লিনিং' },
        { title: 'Sofa & Carpet Cleaning', titleBn: 'সোফা ও কার্পেট ক্লিনিং' },
        { title: 'Move-in & Move-out Cleaning', titleBn: 'মুভ-ইন ও মুভ-আউট ক্লিনিং' },
      ],
      pricingItems: [
        { name: 'Kitchen & Bathroom Deep Cleaning', nameBn: 'কিচেন ও বাথরুম ডিপ ক্লিনিং', priceAmount: 1200, priceLabel: '৳১,২০০ থেকে (ডেমো)', unit: 'প্রতি ইউনিট', isDemoPrice: true },
        { name: 'Complete Home / Office Deep Clean', nameBn: 'সম্পূর্ণ বাসা / অফিস ডিপ ক্লিনিং', priceAmount: 3500, priceLabel: '৳৩,৫০০ থেকে (ডেমো)', unit: 'আয়তন অনুযায়ী', isDemoPrice: true },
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
      isDraftContent: false,
      displayOrder: 10,
    },
    {
      category: c2,
      name: 'হোম ও অফিস রিলোকেশন সার্ভিস',
      nameEn: 'Home & Office Relocation Services',
      slug: 'home-office-relocation-services',
      description:
        'Household & office shifting, furniture & equipment moving, packing & unpacking assistance, loading & unloading, and transportation & relocation support.',
      descriptionBn:
        'বাসা ও অফিস শিফটিং, ফার্নিচার ও অফিস যন্ত্রপাতি স্থানান্তর, প্যাকিং ও আনপ্যাকিং সহায়তা, লোডিং ও আনলোডিং এবং পরিবহন সমন্বয় সেবা।',
      tasks: [
        { title: 'Household & Office Shifting', titleBn: 'বাসা ও অফিস শিফটিং' },
        { title: 'Furniture & Equipment Moving', titleBn: 'ফার্নিচার ও ইকুইপমেন্ট মুভিং' },
        { title: 'Packing & Unpacking Assistance', titleBn: 'প্যাকিং ও আনপ্যাকিং সহায়তা' },
        { title: 'Loading & Unloading', titleBn: 'লোডিং ও আনলোডিং' },
        { title: 'Transportation & Relocation Support', titleBn: 'ট্রান্সপোর্টেশন ও রিলোকেশন সাপোর্ট' },
      ],
      pricingItems: [
        { name: 'Household Shifting Support', nameBn: 'বাসা শিফটিং সাপোর্ট (ডেমো)', priceAmount: 4500, priceLabel: '৳৪,৫০০ থেকে (ডেমো)', unit: 'দূরত্ব ও মালামাল অনুযায়ী', isDemoPrice: true },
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
      isDraftContent: false,
      displayOrder: 11,
    },
    {
      category: c2,
      name: 'ইনটেরিয়র ডেকোরেশন ও রেনোভেশন',
      nameEn: 'Interior Decoration & Renovation',
      slug: 'interior-decoration-renovation',
      description:
        'Home & office interior decoration, room & space renovation, false ceiling installation & repair, wall design & decorative finishing, and kitchen & bathroom renovation.',
      descriptionBn:
        'বাসা ও অফিসের ইনটেরিয়র ডেকোরেশন, রুম ও স্পেস রেনোভেশন, ফলস সিলিং স্থাপন ও মেরামত, ওয়াল ডিজাইন ও ডেকোরেটিভ ফিনিশিং এবং কিচেন ও বাথরুম রেনোভেশন।',
      tasks: [
        { title: 'Home & Office Interior Decoration', titleBn: 'হোম ও অফিস ইনটেরিয়র ডেকোরেশন' },
        { title: 'Room & Space Renovation', titleBn: 'রুম ও স্পেস রেনোভেশন' },
        { title: 'False Ceiling Installation & Repair', titleBn: 'ফলস সিলিং ইনস্টলেশন ও মেরামত' },
        { title: 'Wall Design & Decorative Finishing', titleBn: 'ওয়াল ডিজাইন ও ডেকোরেটিভ ফিনিশিং' },
        { title: 'Kitchen & Bathroom Renovation', titleBn: 'কিচেন ও বাথরুম রেনোভেশন' },
      ],
      pricingItems: [
        { name: 'On-Site Renovation Survey & Estimate', nameBn: 'সাইট পরিদর্শন ও রেনোভেশন এস্টিমেট', priceAmount: 500, priceLabel: '৳৫০০ (ডেমো)', unit: 'প্রজেক্ট সমন্বয়যোগ্য', isDemoPrice: true },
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
      isDraftContent: false,
      displayOrder: 12,
    },
    {
      category: c2,
      name: 'ইনটেরিয়র ও এক্সটেরিয়র ওয়াল পেইন্টিং',
      nameEn: 'Interior & Exterior Wall Painting',
      slug: 'interior-exterior-wall-painting',
      description:
        'New wall painting, interior & exterior repainting, wall putty & surface preparation, crack filling & surface repair, and decorative wall finishing.',
      descriptionBn:
        'নতুন দেয়ালে রঙ, অভ্যন্তরীণ ও বাহ্যিক রিপেইন্টিং, ওয়াল পুটিং ও সারফেস প্রস্তুতি, ফাটল মেরামত এবং ডেকোরেটিভ ওয়াল ফিনিশিং।',
      tasks: [
        { title: 'New Wall Painting', titleBn: 'নতুন ওয়াল পেইন্টিং' },
        { title: 'Interior & Exterior Repainting', titleBn: 'ইনটেরিয়র ও এক্সটেরিয়র রিপেইন্টিং' },
        { title: 'Wall Putty & Surface Preparation', titleBn: 'ওয়াল পুটিং ও সারফেস প্রস্তুতি' },
        { title: 'Crack Filling & Surface Repair', titleBn: 'ক্র্যাক ফিলিং ও সারফেস মেরামত' },
        { title: 'Decorative Wall Finishing', titleBn: 'ডেকোরেটিভ ওয়াল ফিনিশিং' },
      ],
      pricingItems: [
        { name: 'Per Sq. Ft. Labor Estimate', nameBn: 'প্রতি বর্গফুট রঙের কাজ (ডেমো)', priceAmount: 18, priceLabel: '৳১৮/বর্গফুট থেকে (ডেমো)', unit: 'প্রতি বর্গফুট', isDemoPrice: true },
        { name: 'Single Room Repainting', nameBn: 'সিঙ্গেল রুম রিপেইন্টিং', priceAmount: 2800, priceLabel: '৳২,৮০০ থেকে (ডেমো)', unit: 'রুমের সাইজ অনুযায়ী', isDemoPrice: true },
      ],
      startingPrice: 1800,
      isDemoPrice: true,
      estimatedDuration: '১–৪ দিন',
      propertyTypes: ['Residential', 'Commercial'],
      benefits: ['পরিপাটি ফিনিশিং ও পরিষ্কার হস্তান্তর', 'অভিজ্ঞ পেইন্টার টিম'],
      faqs: standardFaqs('ওয়াল পেইন্টিং'),
      icon: 'paintbrush',
      illustrationType: 'painting',
      skillTags: ['রং ও পেইন্টিং', 'ইনটেরিয়র'],
      featured: true,
      isDraftContent: false,
      displayOrder: 13,
    },
    {
      category: c2,
      name: 'জেনারেল রিপেয়ার ও প্রপার্টি মেইনটেন্যান্স',
      nameEn: 'General Repairs & Property Maintenance',
      slug: 'general-repairs-property-maintenance',
      description:
        'Doors, windows & furniture repair, minor building & structural maintenance, ceiling & wall repair, fixture & fitting replacement, and routine property maintenance.',
      descriptionBn:
        'দরজা, জানালা ও ফার্নিচার মেরামত, ছোট বিল্ডিং ও স্ট্রাকচারাল মেইনটেন্যান্স, সিলিং ও দেয়াল মেরামত, ফিক্সচার পরিবর্তন এবং নিয়মিত প্রপার্টি রক্ষণাবেক্ষণ।',
      tasks: [
        { title: 'Doors, Windows & Furniture Repair', titleBn: 'দরজা, জানালা ও ফার্নিচার মেরামত' },
        { title: 'Minor Building & Structural Maintenance', titleBn: 'ছোট বিল্ডিং ও স্ট্রাকচারাল মেইনটেন্যান্স' },
        { title: 'Ceiling & Wall Repair', titleBn: 'সিলিং ও ওয়াল মেরামত' },
        { title: 'Fixture & Fitting Replacement', titleBn: 'ফিক্সচার ও ফিটিংস পরিবর্তন' },
        { title: 'Routine Property Maintenance', titleBn: 'রুটিন প্রপার্টি মেইনটেন্যান্স' },
      ],
      pricingItems: [
        { name: 'General Maintenance Visit', nameBn: 'জেনারেল মেইনটেন্যান্স ভিজিট', priceAmount: 500, priceLabel: '৳৫০০ থেকে (ডেমো)', unit: 'প্রাথমিক লেবার', isDemoPrice: true },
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
      isDraftContent: false,
      displayOrder: 14,
    },

    // ================= 03. NEW CONSTRUCTION & INSTALLATION (7 Services) =================
    {
      category: c3,
      name: 'ইলেকট্রিক্যাল ওয়্যারিং ও লাইন ইনস্টলেশন',
      nameEn: 'Electrical Wiring & Line Installation',
      slug: 'electrical-wiring-line-installation',
      description:
        'Complete building electrical wiring, main power line installation, DB & MCB setup, switch/socket & lighting installation, and fan & fixture installation.',
      descriptionBn:
        'নতুন ভবনের সম্পূর্ণ ইলেকট্রিক্যাল ওয়্যারিং, মেইন পাওয়ার লাইন ইনস্টলেশন, ডিবি ও এমসিবি সেটআপ, সুইচ, সকেট, লাইটিং ও ফ্যান ইনস্টলেশন।',
      tasks: [
        { title: 'Complete Building Electrical Wiring', titleBn: 'সম্পূর্ণ ভবনের ইলেকট্রিক্যাল ওয়্যারিং' },
        { title: 'Main Power Line Installation', titleBn: 'মেইন পাওয়ার লাইন ইনস্টলেশন' },
        { title: 'Distribution Board (DB) & MCB Setup', titleBn: 'ডিবি ও এমসিবি সেটআপ' },
        { title: 'Switch, Socket & Lighting Installation', titleBn: 'সুইচ, সকেট ও লাইটিং ইনস্টলেশন' },
        { title: 'Fan & Electrical Fixture Installation', titleBn: 'ফ্যান ও ইলেকট্রিক্যাল ফিক্সচার ইনস্টলেশন' },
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
      isDraftContent: false,
      displayOrder: 15,
    },
    {
      category: c3,
      name: 'প্লাম্বিং ও ওয়াটার সাপ্লাই লাইন ইনস্টলেশন',
      nameEn: 'Plumbing & Water Supply Line Installation',
      slug: 'plumbing-water-supply-line-installation',
      description:
        'Complete water supply line setup, bathroom & kitchen plumbing installation, drainage & wastewater line installation, water tank & pump connection, and sanitary pipeline installation.',
      descriptionBn:
        'সম্পূর্ণ ওয়াটার সাপ্লাই লাইন সেটআপ, বাথরুম ও কিচেন প্লাম্বিং, ড্রেইনেজ ও বর্জ্য পানি লাইন, ওয়াটার ট্যাংক ও পাম্প সংযোগ এবং স্যানিটারি পাইপলাইন ইনস্টলেশন।',
      tasks: [
        { title: 'Complete Water Supply Line Setup', titleBn: 'সম্পূর্ণ ওয়াটার সাপ্লাই লাইন সেটআপ' },
        { title: 'Bathroom & Kitchen Plumbing Installation', titleBn: 'বাথরুম ও কিচেন প্লাম্বিং ইনস্টলেশন' },
        { title: 'Drainage & Wastewater Line Installation', titleBn: 'ড্রেইনেজ ও বর্জ্য পানি লাইন ইনস্টলেশন' },
        { title: 'Water Tank & Pump Connection', titleBn: 'ওয়াটার ট্যাংক ও পাম্প সংযোগ' },
        { title: 'Sanitary Pipeline Installation', titleBn: 'স্যানিটারি পাইপলাইন ইনস্টলেশন' },
      ],
      pricingItems: [
        { name: 'Bathroom Full Plumbing Installation', nameBn: 'বাথরুম সম্পূর্ণ প্লাম্বিং ইনস্টলেশন (ডেমো)', priceAmount: 4500, priceLabel: '৳৪,৫০০ থেকে (ডেমো)', unit: 'প্রতি বাথরুম', isDemoPrice: true },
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
      isDraftContent: false,
      displayOrder: 16,
    },
    {
      category: c3,
      name: 'স্টেইনলেস স্টিল (SS) ও থাই অ্যালুমিনিয়াম ওয়ার্কস',
      nameEn: 'Stainless Steel (SS) & Thai Aluminium Works',
      slug: 'ss-thai-aluminium-works',
      description:
        'Thai aluminium window & door installation, aluminium frame & partition installation, stainless steel (SS) fabrication & fitting, and aluminium & SS repair/replacement.',
      descriptionBn:
        'থাই অ্যালুমিনিয়াম জানালা ও দরজা ইনস্টলেশন, অ্যালুমিনিয়াম ফ্রেম ও পার্টিশন, স্টেইনলেস স্টিল (SS) ফ্যাব্রিকেশন ও ফিটিং এবং মেরামত।',
      tasks: [
        { title: 'Thai Aluminium Window & Door Installation', titleBn: 'থাই অ্যালুমিনিয়াম জানালা ও দরজা ইনস্টলেশন' },
        { title: 'Aluminium Frame & Partition Installation', titleBn: 'অ্যালুমিনিয়াম ফ্রেম ও পার্টিশন ইনস্টলেশন' },
        { title: 'Stainless Steel (SS) Fabrication & Fitting', titleBn: 'স্টেইনলেস স্টিল (SS) ফ্যাব্রিকেশন ও ফিটিং' },
        { title: 'Aluminium & SS Repair and Replacement', titleBn: 'অ্যালুমিনিয়াম ও এসএস মেরামত ও পরিবর্তন' },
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
      isDraftContent: false,
      displayOrder: 17,
    },
    {
      category: c3,
      name: 'গ্লাস ইনস্টলেশন ও ফিটিং',
      nameEn: 'Glass Installation & Fitting',
      slug: 'glass-installation-fitting',
      description:
        'Glass door & window installation, glass partition installation, shower glass installation, glass fitting & finishing, and custom glass installation.',
      descriptionBn:
        'গ্লাস ডোর ও জানালা ইনস্টলেশন, গ্লাস পার্টিশন, শাওয়ার গ্লাস এনক্লোজার, গ্লাস ফিটিং ও ফিনিশিং এবং কাস্টম গ্লাস ইনস্টলেশন।',
      tasks: [
        { title: 'Glass Door & Window Installation', titleBn: 'গ্লাস ডোর ও জানালা ইনস্টলেশন' },
        { title: 'Glass Partition Installation', titleBn: 'গ্লাস পার্টিশন ইনস্টলেশন' },
        { title: 'Shower Glass Installation', titleBn: 'শাওয়ার গ্লাস ইনস্টলেশন' },
        { title: 'Glass Fitting & Finishing', titleBn: 'গ্লাস ফিটিং ও ফিনিশিং' },
        { title: 'Custom Glass Installation', titleBn: 'কাস্টম গ্লাস ইনস্টলেশন' },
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
      isDraftContent: false,
      displayOrder: 18,
    },
    {
      category: c3,
      name: 'নতুন ভবনের ইনটেরিয়র ও এক্সটেরিয়র পেইন্টিং',
      nameEn: 'Interior & Exterior Painting',
      slug: 'new-construction-interior-exterior-painting',
      description:
        'New building painting, interior & exterior wall finishing, putty & surface preparation, primer & paint application, and final painting & touch-ups.',
      descriptionBn:
        'নতুন ভবনের পেইন্টিং, ইনটেরিয়র ও এক্সটেরিয়র ওয়াল ফিনিশিং, পুটিং ও সারফেস প্রস্তুতি, প্রাইমার ও পেইন্ট অ্যাপ্লিকেশন এবং ফাইনাল টাচ-আপ।',
      tasks: [
        { title: 'New Building Painting', titleBn: 'নতুন বিল্ডিং পেইন্টিং' },
        { title: 'Interior & Exterior Wall Finishing', titleBn: 'ইনটেরিয়র ও এক্সটেরিয়র ওয়াল ফিনিশিং' },
        { title: 'Putty & Surface Preparation', titleBn: 'পুটিং ও সারফেস প্রস্তুতি' },
        { title: 'Primer & Paint Application', titleBn: 'প্রাইমার ও পেইন্ট অ্যাপ্লিকেশন' },
        { title: 'Final Painting & Touch-ups', titleBn: 'ফাইনাল পেইন্টিং ও টাচ-আপ' },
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
      isDraftContent: false,
      displayOrder: 19,
    },
    {
      category: c3,
      name: 'ইনটেরিয়র ডেকোরেশন ও ফিনিশিং',
      nameEn: 'Interior Decoration & Finishing',
      slug: 'interior-decoration-finishing',
      description:
        'Residential & commercial interior work, false ceiling design & installation, wall & ceiling finishing, kitchen & bathroom finishing, and interior fixtures & decorative fittings.',
      descriptionBn:
        'বাসা ও অফিসের পূর্ণাঙ্গ ইনটেরিয়র কাজ, ফলস সিলিং ডিজাইন ও ইনস্টলেশন, দেয়াল ও সিলিং ফিনিশিং, কিচেন ও বাথরুম ফিনিশিং এবং ডেকোরেটিভ ফিটিংস।',
      tasks: [
        { title: 'Residential & Commercial Interior Work', titleBn: 'রেসিডেনশিয়াল ও কমার্শিয়াল ইনটেরিয়র কাজ' },
        { title: 'False Ceiling Design & Installation', titleBn: 'ফলস সিলিং ডিজাইন ও ইনস্টলেশন' },
        { title: 'Wall & Ceiling Finishing', titleBn: 'ওয়াল ও সিলিং ফিনিশিং' },
        { title: 'Kitchen & Bathroom Finishing', titleBn: 'কিচেন ও বাথরুম ফিনিশিং' },
        { title: 'Interior Fixtures & Decorative Fittings', titleBn: 'ইনটেরিয়র ফিক্সচার ও ডেকোরেটিভ ফিটিংস' },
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
      isDraftContent: false,
      displayOrder: 20,
    },
    {
      category: c3,
      name: 'অন্যান্য কনস্ট্রাকশন-রিলেটেড টেকনিক্যাল সার্ভিস',
      nameEn: 'Other Construction-Related Technical Services',
      slug: 'other-construction-technical-services',
      description:
        'Building maintenance & repair, renovation & finishing support, additional electrical & plumbing works, and customized construction-related solutions.',
      descriptionBn:
        'বিল্ডিং মেইনটেন্যান্স ও মেরামত, রেনোভেশন ও ফিনিশিং সাপোর্ট, অতিরিক্ত ইলেকট্রিক্যাল ও প্লাম্বিং কাজ এবং কাস্টমাইজড নির্মাণ-সম্পর্কিত কারিগরি সমাধান।',
      tasks: [
        { title: 'Building Maintenance & Repair', titleBn: 'বিল্ডিং মেইনটেন্যান্স ও মেরামত' },
        { title: 'Renovation & Finishing Support', titleBn: 'রেনোভেশন ও ফিনিশিং সাপোর্ট' },
        { title: 'Additional Electrical & Plumbing Works', titleBn: 'অতিরিক্ত ইলেকট্রিক্যাল ও প্লাম্বিং কাজ' },
        { title: 'Customized Construction-Related Solutions', titleBn: 'কাস্টমাইজড কনস্ট্রাকশন-রিলেটেড সলিউশন' },
      ],
      pricingItems: [
        { name: 'Technical Site Inspection', nameBn: 'টেকনিক্যাল সাইট ইন্সপেকশন (ডেমো)', priceAmount: 600, priceLabel: '৳৬০০ (ডেমো)', unit: 'প্রতি ভিজিট', isDemoPrice: true },
      ],
      startingPrice: 600,
      isDemoPrice: true,
      estimatedDuration: 'কাজের ধরন অনুযায়ী',
      propertyTypes: ['New Construction', 'Commercial'],
      benefits: ['হ্যান্ডওভার-পূর্ব টেকনিক্যাল চেকলিস্ট', 'অভিজ্ঞ টিম'],
      faqs: standardFaqs('কনস্ট্রাকশন টেকনিক্যাল সার্ভিস'),
      icon: 'hard-hat',
      illustrationType: 'construction-tech',
      skillTags: ['কনস্ট্রাকশন', 'ওয়াটারপ্রুফিং', 'এসি সার্ভিস'],
      featured: false,
      isDraftContent: false,
      displayOrder: 21,
    },
  ];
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
    'One Call. Complete Property Solutions | মেরামত • রক্ষণাবেক্ষণ • নির্মাণ কারিগরি সেবা | ৫ দিনের ফ্রি সার্ভিস গ্যারান্টি',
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

async function seedCatalogIfEmpty({ resetCatalog = false } = {}) {
  if (resetCatalog) {
    await Service.deleteMany({});
    await ServiceCategory.deleteMany({});
  }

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
