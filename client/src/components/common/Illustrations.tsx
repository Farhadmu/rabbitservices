import React from 'react';
import type { ServiceAreaItem } from '../../types';

export const HeroPropertyIllustration: React.FC = () => (
  <svg
    viewBox="0 0 520 390"
    className="w-full max-w-[490px] h-auto mx-auto select-none"
    role="img"
    aria-label="Rabbit Service Complete Home and Property Solutions Illustration"
  >
    {/* Subtle Ground Shadow */}
    <rect x="65" y="330" width="380" height="8" rx="4" fill="#E3DBD4" />

    {/* House Structure (Teal Outline & Clean White Fill) */}
    <path
      d="M145 168L265 72L385 168V330H145V168Z"
      fill="#FFFFFF"
      stroke="#0F4C5C"
      strokeWidth="4"
      strokeLinejoin="round"
    />

    {/* Bold Rabbit Orange Roof */}
    <path
      d="M120 176L265 60L410 176"
      fill="none"
      stroke="#FF5A1F"
      strokeWidth="14"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* House Window */}
    <rect x="178" y="195" width="54" height="54" rx="4" fill="#DFF1F5" stroke="#0F4C5C" strokeWidth="2.5" />
    <line x1="205" y1="195" x2="205" y2="249" stroke="#0F4C5C" strokeWidth="2.5" />
    <line x1="178" y1="222" x2="232" y2="222" stroke="#0F4C5C" strokeWidth="2.5" />

    {/* House Main Door */}
    <rect x="292" y="205" width="58" height="125" rx="5" fill="#0F4C5C" />
    <circle cx="338" cy="272" r="4" fill="#FFFFFF" />

    {/* 5-Day Guarantee Circular Badge (Top Right matching Screenshot 1) */}
    <g transform="translate(382, 54)">
      <circle cx="48" cy="48" r="44" fill="#FFFFFF" stroke="#0F4C5C" strokeWidth="6" />
      <path d="M48 25V48L64 56" stroke="#FF5A1F" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <text
        x="48"
        y="114"
        textAnchor="middle"
        fill="#0F4C5C"
        fontSize="16"
        fontWeight="700"
        fontFamily="Baloo Da 2, Hind Siliguri, sans-serif"
      >
        ৫ দিনের গ্যারান্টি
      </text>
    </g>

    {/* Rabbit Service Branded Pickup Van */}
    <g transform="translate(52, 232)">
      {/* Cargo Box */}
      <rect x="0" y="22" width="132" height="62" rx="10" fill="#FF5A1F" />
      {/* Cabin */}
      <path d="M126 36H168L188 58V84H126V36Z" fill="#FF5A1F" />
      {/* Cabin Window */}
      <path d="M132 42H164L178 58H132V42Z" fill="#DFF1F5" stroke="#0F4C5C" strokeWidth="2.5" />
      {/* Brand Text on Van */}
      <text
        x="66"
        y="59"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="14.5"
        fontWeight="700"
        fontFamily="Baloo Da 2, sans-serif"
      >
        Rabbit Service
      </text>
      {/* Front & Rear Wheels */}
      <circle cx="40" cy="86" r="18" fill="#15181E" />
      <circle cx="40" cy="86" r="7" fill="#FFFFFF" />
      <circle cx="152" cy="86" r="18" fill="#15181E" />
      <circle cx="152" cy="86" r="7" fill="#FFFFFF" />
    </g>
  </svg>
);

interface DhakaMapSvgProps {
  areas: ServiceAreaItem[];
  selectedSlug: string;
  onSelect: (area: ServiceAreaItem) => void;
}

export const DhakaMapSvg: React.FC<DhakaMapSvgProps> = ({ areas, selectedSlug, onSelect }) => {
  return (
    <svg viewBox="0 0 320 340" className="w-full max-w-[290px] h-auto mx-auto" role="img" aria-label="Dhaka Service Area Map">
      {/* Stylized Dhaka City Boundary matching Screenshot 6 */}
      <path
        d="M152 24C198 20 236 62 248 112C258 154 276 205 264 252C250 302 204 322 152 316C106 310 74 276 68 228C62 184 56 142 74 96C92 50 118 28 152 24Z"
        fill="#DFF1F5"
        stroke="#0F4C5C"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {areas
        .filter((a) => a.active)
        .map((area) => {
          const cx = 50 + (area.coords.x / 100) * 220;
          const cy = 28 + (area.coords.y / 100) * 280;
          const isSelected = area.slug === selectedSlug;
          return (
            <g
              key={area.slug}
              transform={`translate(${cx}, ${cy})`}
              onClick={() => onSelect(area)}
              className="cursor-pointer"
            >
              {isSelected && <circle r="14" fill="#FF5A1F" opacity="0.22" />}
              <circle
                r={isSelected ? 8.5 : 5.5}
                fill="#FFFFFF"
                stroke="#FF5A1F"
                strokeWidth={isSelected ? 5 : 3.2}
              />
              {isSelected && <circle r="2.5" fill="#FF5A1F" />}
              <title>{area.name}</title>
            </g>
          );
        })}
    </svg>
  );
};

export const ServiceIllustration: React.FC<{ type?: string; className?: string }> = ({
  type = 'general',
  className = 'w-full h-48',
}) => {
  const accent = type === 'construction-tech' || type === 'construction-electrical' ? '#0F4C5C' : '#FF5A1F';
  return (
    <svg viewBox="0 0 320 200" className={className} fill="none" aria-hidden="true">
      <rect x="16" y="16" width="288" height="168" rx="20" fill="#FFF4EC" stroke="#ECE6E0" strokeWidth="2" />
      <circle cx="96" cy="100" r="46" fill="#FFE7DC" />
      <rect x="158" y="54" width="112" height="92" rx="14" fill="#FFFFFF" stroke="#0F4C5C" strokeWidth="3" />
      <rect x="174" y="72" width="80" height="14" rx="7" fill="#DFF1F5" />
      <rect x="174" y="96" width="60" height="10" rx="5" fill={accent} />
      <rect x="174" y="116" width="44" height="10" rx="5" fill="#ECE6E0" />
      {/* Tool Wrench Badge */}
      <circle cx="96" cy="100" r="24" fill={accent} />
      <path
        d="M89 107L103 93M92 92C95 89 100 89 103 92C106 95 106 100 103 103"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
};
