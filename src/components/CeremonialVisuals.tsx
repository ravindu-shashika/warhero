import React, { useState } from 'react';
import type { ForceBranch, Medal } from '../types/memorial';

export const FORCE_BADGE_IMAGES: Record<ForceBranch, string> = {
  Army: '/src/assets/images/badge_sri_lanka_army_1796306727538.jpg',
  Navy: '/src/assets/images/badge_sri_lanka_navy_1796306730018.jpg',
  'Air Force': '/src/assets/images/badge_sri_lanka_airforce_1796306729808.jpg',
  Police: '/src/assets/images/badge_sri_lanka_police_1796306729817.jpg',
};

export const ForceEmblem: React.FC<{
  force: ForceBranch;
  className?: string;
  framed?: boolean;
}> = ({ force, className = 'w-7 h-7', framed = true }) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full bg-white text-[#8D153A] font-serif text-[10px] font-bold border border-[#E5A928]/80 shrink-0 ${className}`}
        aria-hidden="true"
      >
        {force.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 overflow-hidden ${
        framed
          ? 'rounded-full bg-white p-[2px] border border-[#E5A928]/80 shadow-xs'
          : 'bg-white rounded-sm'
      } ${className}`}
    >
      <img
        src={FORCE_BADGE_IMAGES[force]}
        alt={`${force} official crest`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-contain rounded-full"
      />
    </span>
  );
};

export const OilLampIcon: React.FC<{ lit?: boolean; className?: string }> = ({
  lit = true,
  className = 'w-10 h-10',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    {lit && (
      <>
        <path
          d="M24 5C26.5 9 28 12.2 28 14.5C28 16.8 26.2 18.5 24 18.5C21.8 18.5 20 16.8 20 14.5C20 12.2 21.5 9 24 5Z"
          fill="#D97706"
        />
        <path
          d="M24 9.2C25.3 11.4 26 13.1 26 14.4C26 15.6 25.1 16.5 24 16.5C22.9 16.5 22 15.6 22 14.4C22 13.1 22.7 11.4 24 9.2Z"
          fill="#FEF3C7"
        />
      </>
    )}
    <path
      d="M15 21H33L30 27H18L15 21Z"
      fill="#9A6B16"
      stroke="#5C3D09"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path d="M24 27V38" stroke="#9A6B16" strokeWidth="2.4" strokeLinecap="round" />
    <path
      d="M17 38H31L33 42H15L17 38Z"
      fill="#9A6B16"
      stroke="#5C3D09"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path d="M24 18V21" stroke="#78350F" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const MedalVector: React.FC<{ medal: Medal; compact?: boolean }> = ({
  medal,
  compact = false,
}) => {
  const metalFill =
    medal.metalTone === 'gold'
      ? '#C69839'
      : medal.metalTone === 'silver'
      ? '#C7C3BA'
      : '#9F6B43';

  const metalStroke =
    medal.metalTone === 'gold'
      ? '#7D560D'
      : medal.metalTone === 'silver'
      ? '#6D6960'
      : '#603B20';

  const stripeCount = medal.ribbonColors.length;

  return (
    <div
      className={`inline-flex flex-col items-center shrink-0 ${compact ? 'w-9' : 'w-14'}`}
      aria-hidden="true"
    >
      <div
        className={`w-full overflow-hidden border border-black/15 flex ${
          compact ? 'h-4 rounded-[2px]' : 'h-7 rounded-[2px]'
        }`}
      >
        {medal.ribbonColors.map((color, idx) => (
          <div
            key={`${medal.id}-stripe-${idx}`}
            style={{ backgroundColor: color, width: `${100 / stripeCount}%` }}
            className="h-full"
          />
        ))}
      </div>
      {!compact && (
        <svg viewBox="0 0 44 44" className="w-11 h-11 -mt-1 drop-shadow-xs">
          <rect x="19" y="0" width="6" height="6" fill={metalStroke} rx="1" />
          <circle
            cx="22"
            cy="24"
            r="16"
            fill={metalFill}
            stroke={metalStroke}
            strokeWidth="1.6"
          />
          <circle
            cx="22"
            cy="24"
            r="12"
            fill="none"
            stroke={metalStroke}
            strokeWidth="0.9"
            strokeDasharray="2 1.5"
          />
          <text
            x="22"
            y="26.5"
            textAnchor="middle"
            fontSize="7.5"
            fontWeight="700"
            fill="#181615"
            fontFamily="monospace"
          >
            {medal.code}
          </text>
        </svg>
      )}
    </div>
  );
};

interface ArchivalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ArchivalImage: React.FC<ArchivalImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#292524] via-[#1C1917] to-[#3B1818] flex flex-col items-center justify-center p-6 text-center text-[#FBF9F5]">
        <OilLampIcon lit className="w-10 h-10 mb-3 opacity-80" />
        <p className="font-serif text-base font-medium tracking-wide max-w-xs">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

export const NationalHonorRibbon: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div className={`w-full h-1 flex overflow-hidden ${className}`} aria-hidden="true">
    <div className="w-[14%] bg-[#00534E]" />
    <div className="w-[14%] bg-[#D96B00]" />
    <div className="w-[6%] bg-[#E5A928]" />
    <div className="flex-1 bg-[#8D153A]" />
  </div>
);

export const SriLankaFlagBackdrop: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    className={`pointer-events-none select-none overflow-hidden ${className}`}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full opacity-[0.06]"
    >
      {/* Outer Gold Frame */}
      <rect x="0" y="0" width="1200" height="600" fill="#E5A928" />
      {/* Hoist Green & Saffron Stripes */}
      <rect x="28" y="28" width="170" height="544" fill="#00534E" />
      <rect x="198" y="28" width="170" height="544" fill="#D96B00" />
      {/* Gold Divider */}
      <rect x="368" y="28" width="24" height="544" fill="#E5A928" />
      {/* Maroon Fly Field */}
      <rect x="392" y="28" width="780" height="544" fill="#8D153A" />
      {/* Four Corner Bo Leaves */}
      <path d="M430 62 C448 62 460 76 456 96 C438 96 426 82 430 62 Z" fill="#E5A928" />
      <path d="M1134 62 C1116 62 1104 76 1108 96 C1126 96 1138 82 1134 62 Z" fill="#E5A928" />
      <path d="M430 538 C448 538 460 524 456 504 C438 504 426 518 430 538 Z" fill="#E5A928" />
      <path d="M1134 538 C1116 538 1104 524 1108 504 C1126 504 1138 518 1134 538 Z" fill="#E5A928" />
      {/* Ceremonial Heraldic Lion Silhouette */}
      <g transform="translate(650, 145) scale(1.15)" fill="#E5A928">
        <path d="M150 38 L166 10 L176 14 L162 56 L178 68 C192 80 198 102 192 124 L212 138 C228 150 236 172 226 196 L206 232 L182 228 L194 190 L164 176 L150 232 L124 232 L134 176 L92 184 L74 232 L48 228 L66 170 C50 156 44 134 54 112 C42 96 42 74 58 60 C72 48 92 50 104 64 L118 44 C126 34 138 32 150 38 Z" />
        <path d="M44 132 C18 120 12 88 28 64 C36 52 50 48 58 58 C46 74 46 98 62 112 Z" />
        <path d="M152 16 L192 14 L166 48 Z" />
      </g>
    </svg>
    <div className="absolute inset-0 bg-gradient-to-b from-[#FBF9F5]/45 via-transparent to-[#FBF9F5]" />
  </div>
);

