import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../../context/SettingsContext';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showSubtitle?: boolean;
}

export const RabbitMarkSvg: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-7 h-7',
  color = '#5B14E8',
}) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
    {/* Left tilted rabbit ear */}
    <path
      d="M27 21C22 13 15 11 12 15C9.5 18.5 15 24 23 24"
      fill={color}
    />
    {/* Right upright rabbit ear */}
    <path
      d="M35 20C38 10 45 5 49 8C52.5 10.5 48 19 40 24"
      fill={color}
    />
    {/* Stylized 'a' loop */}
    <path
      d="M44 37C44 45.8 37.5 52 29.5 52C21.2 52 15 45.6 15 37.2C15 28.8 21.4 22.5 29.8 22.5C38.4 22.5 44 28.6 44 37ZM44 37V51"
      stroke={color}
      strokeWidth="6.5"
      strokeLinecap="round"
    />
    {/* Center eye/dot */}
    <circle cx="29.5" cy="37.2" r="5.5" fill={color} />
  </svg>
);

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'dark', showSubtitle = true }) => {
  const { settings } = useSiteData();
  const companyName = settings?.companyName || 'Rabbit Service';

  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group focus:outline-none shrink-0">
      {settings?.logoUrl ? (
        <img
          src={settings.logoUrl}
          alt={companyName}
          className="w-10 h-10 rounded-xl object-cover border border-[#E5E1F2]"
        />
      ) : (
        <span
          className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform ${
            variant === 'light'
              ? 'bg-gradient-to-br from-[#7C4DFF] to-[#5B14E8]'
              : 'bg-white dark:bg-[#1A1F38] border border-[#E5E1F2] dark:border-[#262C4A]'
          }`}
        >
          <RabbitMarkSvg className="w-7 h-7" color={variant === 'light' ? '#FFFFFF' : '#5B14E8'} />
        </span>
      )}

      <div className="flex flex-col leading-none">
        <span
          className={`font-heading font-extrabold text-[21px] tracking-tight ${
            variant === 'light' ? 'text-white' : 'text-[#15182B] dark:text-white'
          }`}
        >
          Rabbit
        </span>
        {showSubtitle && (
          <span
            className={`text-[9.5px] font-bold tracking-[0.28em] uppercase mt-0.5 ${
              variant === 'light' ? 'text-purple-200' : 'text-[#5A627A] dark:text-[#A7AECB]'
            }`}
          >
            SERVICE
          </span>
        )}
      </div>
    </Link>
  );
};
