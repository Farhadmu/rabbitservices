import React from 'react';
import type { ServiceAreaItem } from '../../types';

export const HeroPropertyIllustration: React.FC = () => (
  <svg
    viewBox="0 0 540 400"
    className="w-full max-w-[520px] h-auto mx-auto select-none"
    role="img"
    aria-label="Rabbit Service AC and Home Technician Illustration"
  >
    <defs>
      <linearGradient id="purpleBlob" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#7C4DFF" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#5B14E8" stopOpacity="0.48" />
      </linearGradient>
      <linearGradient id="uniformGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1B236B" />
        <stop offset="100%" stopColor="#0F1448" />
      </linearGradient>
    </defs>

    {/* Soft Purple Organic Backdrop & House Silhouette */}
    <ellipse cx="330" cy="245" rx="185" ry="135" fill="url(#purpleBlob)" />
    <path
      d="M335 160L435 88L520 155V340H335V160Z"
      fill="#5B14E8"
      opacity="0.14"
    />
    <rect x="415" y="185" width="38" height="38" rx="4" fill="#FFFFFF" opacity="0.55" />
    <rect x="462" y="185" width="38" height="38" rx="4" fill="#FFFFFF" opacity="0.55" />

    {/* Wall-mounted Split AC Unit */}
    <g transform="translate(80, 42)">
      <rect x="0" y="0" width="235" height="90" rx="14" fill="#FFFFFF" stroke="#E5E1F2" strokeWidth="3" />
      <rect x="16" y="62" width="203" height="16" rx="6" fill="#0F1448" />
      <line x1="28" y1="70" x2="205" y2="70" stroke="#7C4DFF" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="204" cy="24" r="4" fill="#5B14E8" />
      <rect x="20" y="18" width="52" height="8" rx="4" fill="#F1EAFF" />
    </g>

    {/* Technician Servicing the AC (Navy & Purple Uniform + Rabbit Cap) */}
    <g transform="translate(230, 56)">
      {/* Arm reaching AC */}
      <path
        d="M80 120C48 118 22 104 10 82L34 72C44 88 64 96 92 98Z"
        fill="#F4C7A5"
      />
      {/* Purple Protective Glove */}
      <circle cx="16" cy="74" r="14" fill="#5B14E8" />

      {/* Torso / Uniform */}
      <path
        d="M78 116C78 96 102 86 132 86C166 86 196 104 202 138L212 284H68L78 116Z"
        fill="url(#uniformGrad)"
      />
      {/* Purple collar & sleeve trim */}
      <path d="M108 86L134 108L158 86" fill="none" stroke="#7C4DFF" strokeWidth="6" strokeLinejoin="round" />
      <rect x="64" y="128" width="26" height="58" rx="10" transform="rotate(-14 64 128)" fill="#5B14E8" />

      {/* Rabbit Logo on Technician Shirt */}
      <g transform="translate(115, 165) scale(0.55)">
        <path d="M27 21C22 13 15 11 12 15C9.5 18.5 15 24 23 24" fill="#FFFFFF" />
        <path d="M35 20C38 10 45 5 49 8C52.5 10.5 48 19 40 24" fill="#FFFFFF" />
        <path
          d="M44 37C44 45.8 37.5 52 29.5 52C21.2 52 15 45.6 15 37.2C15 28.8 21.4 22.5 29.8 22.5C38.4 22.5 44 28.6 44 37ZM44 37V51"
          stroke="#FFFFFF"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <circle cx="29.5" cy="37.2" r="5.5" fill="#FFFFFF" />
      </g>
      <text
        x="133"
        y="214"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="13"
        fontWeight="700"
        fontFamily="Baloo Da 2, sans-serif"
      >
        Rabbit
      </text>

      {/* Head & Beard */}
      <circle cx="128" cy="48" r="28" fill="#F4C7A5" />
      <path d="M104 54C108 72 138 74 148 58C136 62 118 62 104 54Z" fill="#1E2030" />
      {/* Purple Cap */}
      <path d="M98 38C100 18 122 10 144 16C156 20 162 30 160 38H98Z" fill="#5B14E8" />
      <path d="M84 38H156" stroke="#4A0EC9" strokeWidth="6" strokeLinecap="round" />
    </g>
  </svg>
);

export const AboutHouseIllustration: React.FC = () => (
  <svg viewBox="0 0 380 230" className="w-full max-w-[360px] h-auto mx-auto" fill="none" aria-hidden="true">
    <ellipse cx="190" cy="202" rx="150" ry="14" fill="#5B14E8" opacity="0.16" />
    {/* House Body */}
    <path d="M68 106L190 30L312 106V198H68V106Z" fill="#FFFFFF" stroke="#0F1448" strokeWidth="3.5" strokeLinejoin="round" />
    {/* Roof */}
    <path d="M46 114L190 22L334 114" stroke="#5B14E8" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
    {/* Windows & Door */}
    <rect x="98" y="122" width="50" height="46" rx="6" fill="#F1EAFF" stroke="#0F1448" strokeWidth="2.5" />
    <rect x="232" y="122" width="50" height="46" rx="6" fill="#F1EAFF" stroke="#0F1448" strokeWidth="2.5" />
    <rect x="168" y="126" width="44" height="72" rx="6" fill="#0F1448" />
    <circle cx="202" cy="164" r="3.5" fill="#FF7A00" />
  </svg>
);

interface DhakaMapProps {
  selectedAreaName: string;
}

const DHAKA_AREA_COORDS: Record<string, { lat: number; lng: number }> = {
  রামপুরা: { lat: 23.7619, lng: 90.4203 },
  বাড্ডা: { lat: 23.7805, lng: 90.4267 },
  মতিঝিল: { lat: 23.733, lng: 90.4172 },
  মিরপুর: { lat: 23.8223, lng: 90.3654 },
  উত্তরা: { lat: 23.8759, lng: 90.3795 },
  ধানমন্ডি: { lat: 23.7461, lng: 90.3742 },
  গুলশান: { lat: 23.7925, lng: 90.4078 },
  মোহাম্মদপুর: { lat: 23.7662, lng: 90.3589 },
  বনশ্রী: { lat: 23.7618, lng: 90.4337 },
  খিলগাঁও: { lat: 23.751, lng: 90.4255 },
};

export const DhakaMapSvg: React.FC<DhakaMapProps> = ({ selectedAreaName }) => {
  const coords = DHAKA_AREA_COORDS[selectedAreaName] || { lat: 23.7808, lng: 90.4071 };
  const mapUrl = `https://maps.google.com/maps?q=${coords.lat},${coords.lng}&z=14&output=embed`;

  return (
    <div className="w-full h-[320px] sm:h-[360px] rounded-2xl overflow-hidden border border-[#E5E1F2] bg-[#F1EAFF]">
      <iframe
        title={`Dhaka Service Area Map — ${selectedAreaName}`}
        src={mapUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full border-0"
        allowFullScreen
      />
    </div>
  );
};

export const ServiceIllustration: React.FC<{ type?: string; className?: string }> = ({
  type = 'general',
  className = 'w-full h-48',
}) => {
  const accent = type === 'construction-tech' || type === 'construction-electrical' ? '#0F1448' : '#5B14E8';
  return (
    <svg viewBox="0 0 320 200" className={className} fill="none" aria-hidden="true">
      <rect x="16" y="16" width="288" height="168" rx="20" fill="#F7F4FF" stroke="#E5E1F2" strokeWidth="2" />
      <circle cx="96" cy="100" r="46" fill="#F1EAFF" />
      <rect x="158" y="54" width="112" height="92" rx="14" fill="#FFFFFF" stroke="#0F1448" strokeWidth="3" />
      <rect x="174" y="72" width="80" height="14" rx="7" fill="#E8ECFF" />
      <rect x="174" y="96" width="60" height="10" rx="5" fill={accent} />
      <rect x="174" y="116" width="44" height="10" rx="5" fill="#E5E1F2" />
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
