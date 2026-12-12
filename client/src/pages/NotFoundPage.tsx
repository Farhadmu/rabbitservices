import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Wrench } from 'lucide-react';
import { PageMeta } from '../components/common/UiStates';

export const NotFoundPage: React.FC = () => (
  <div className="min-h-[65vh] flex items-center justify-center px-4 py-16 bg-[#FFF4EC]/40">
    <PageMeta title="পৃষ্ঠা পাওয়া যায়নি (404) | Rabbit Service" description="পৃষ্ঠাটি পাওয়া যায়নি।" />
    <div className="text-center max-w-md space-y-4">
      <p className="font-heading font-extrabold text-7xl text-[#5B14E8]">404</p>
      <h1 className="font-heading font-bold text-2xl sm:text-3xl text-[#15181E]">
        দুঃখিত, পৃষ্ঠাটি পাওয়া যায়নি
      </h1>
      <p className="text-sm text-[#5A6470]">
        আপনি যে লিংকটি খুঁজছেন তা পরিবর্তন করা হয়েছে অথবা বর্তমানে উপলব্ধ নয়।
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link to="/" className="btn-primary text-sm">
          <Home className="w-4 h-4" />
          <span>হোম পেজে যান</span>
        </Link>
        <Link to="/services" className="btn-outline text-sm">
          <Wrench className="w-4 h-4" />
          <span>সার্ভিস দেখুন</span>
        </Link>
      </div>
    </div>
  </div>
);
