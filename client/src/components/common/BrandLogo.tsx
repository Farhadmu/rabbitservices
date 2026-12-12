import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../../context/SettingsContext';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showSubtitle?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'dark', showSubtitle = true }) => {
  const { settings } = useSiteData();
  const companyName = settings?.companyName || 'Rabbit Service';

  return (
    <Link to="/" className="inline-flex items-center gap-3 group focus:outline-none">
      {settings?.logoUrl ? (
        <img
          src={settings.logoUrl}
          alt={companyName}
          className="w-10 h-10 rounded-full object-cover border border-[#ECE6E0]"
        />
      ) : (
        <span className="w-10 h-10 rounded-full bg-[#FF5A1F] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
          <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" aria-hidden="true">
            {/* Left & Right Rabbit Ears */}
            <path d="M14 16C12 10 13 6 15.5 6C17.8 6 18.2 11 17.8 15.5" fill="#FFFFFF" />
            <path d="M26 16C28 10 27 6 24.5 6C22.2 6 21.8 11 22.2 15.5" fill="#FFFFFF" />
            {/* Rabbit Face */}
            <circle cx="20" cy="23" r="9.5" fill="#FFFFFF" />
            {/* Eyes */}
            <circle cx="16.8" cy="21.5" r="1.4" fill="#FF5A1F" />
            <circle cx="23.2" cy="21.5" r="1.4" fill="#FF5A1F" />
            {/* Smile */}
            <path
              d="M17.2 25.4C18.2 26.8 21.8 26.8 22.8 25.4"
              stroke="#FF5A1F"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </span>
      )}

      <div className="flex flex-col leading-tight">
        <span
          className={`font-heading font-extrabold text-[19px] tracking-tight ${
            variant === 'light' ? 'text-white' : 'text-[#15181E]'
          }`}
        >
          {companyName}
        </span>
        {showSubtitle && (
          <span className={`text-[11px] font-medium ${variant === 'light' ? 'text-gray-300' : 'text-[#5A6470]'}`}>
            মেরামত • রক্ষণাবেক্ষণ • নির্মাণ
          </span>
        )}
      </div>
    </Link>
  );
};
