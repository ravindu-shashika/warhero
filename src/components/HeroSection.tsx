import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ForceBranch, Language, LocalizedText } from '../types/memorial';
import type { UIStrings } from '../i18n/translations';
import { FORCE_LABELS } from '../i18n/translations';
import { ArchivalImage, ForceEmblem, SriLankaFlagBackdrop } from './CeremonialVisuals';

interface HeroSlide {
  src: string;
  force: ForceBranch;
  branch: LocalizedText;
  caption: LocalizedText;
}

const FORCE_BADGE_SHOWCASE: {
  force: ForceBranch;
  motto: LocalizedText;
}[] = [
  {
    force: 'Army',
    motto: {
      en: 'Pro Patria · For the Fatherland',
      si: 'මව්බිම වෙනුවෙන් (Pro Patria)',
      ta: 'தாய்நாட்டிற்காக (Pro Patria)',
    },
  },
  {
    force: 'Navy',
    motto: {
      en: 'Golden Fence Around the Nation',
      si: 'රට වට බැඳි රන් වැට',
      ta: 'நாட்டைச் சூழ்ந்த பொன் வேலி',
    },
  },
  {
    force: 'Air Force',
    motto: {
      en: 'Guardians of the Skies',
      si: 'සුරකිමු ලකඹර',
      ta: 'வானைக் காப்போம்',
    },
  },
  {
    force: 'Police',
    motto: {
      en: 'Dhammo Have Rakkhati Dhammacari',
      si: 'ධම්මො හවෙ රක්ඛති ධම්මචාරි',
      ta: 'அறம் காப்பவரை அறம் காக்கும்',
    },
  },
];

const SOLDIER_SLIDES: HeroSlide[] = [
  {
    src: '/src/assets/images/real/army_civil_war.jpg',
    force: 'Army',
    branch: {
      en: 'Sri Lanka Army',
      si: 'ශ්‍රී ලංකා යුද හමුදාව',
      ta: 'இலங்கை இராணுவம்',
    },
    caption: {
      en: 'Sri Lanka Army troops on northern front patrol defending territorial sovereignty.',
      si: 'උතුරු ක්‍රියාන්විත භූමියේ රාජකාරියේ නිරත ශ්‍රී ලංකා යුද හමුදා පාබල සෙබළුන්.',
      ta: 'வடக்குப் பகுதியில் பாதுகாப்புப் பணியில் ஈடுபடும் இலங்கை இராணுவ வீரர்கள்.',
    },
  },
  {
    src: '/src/assets/images/real/army_sf_soldier.jpg',
    force: 'Army',
    branch: {
      en: 'Special Forces & Commando Regiment',
      si: 'විශේෂ බලකාය සහ කමාන්ඩෝ රෙජිමේන්තුව',
      ta: 'விசேட படைப்பிரிவு மற்றும் கமாண்டோ படைப்பிரிவு',
    },
    caption: {
      en: 'Sri Lanka Army Special Forces soldier prepared for forward reconnaissance operations.',
      si: 'විශේෂ මෙහෙයුම් සඳහා සූදානම් ශ්‍රී ලංකා යුද හමුදා විශේෂ බලකා රණවිරුවා.',
      ta: 'சிறப்பு நடவடிக்கைகளுக்குத் தயாராக நிற்கும் இலங்கை இராணுவ விசேட படை வீரர்.',
    },
  },
  {
    src: '/src/assets/images/real/navy_boat_action.jpg',
    force: 'Navy',
    branch: {
      en: 'Sri Lanka Navy',
      si: 'ශ්‍රී ලංකා නාවික හමුදාව',
      ta: 'இலங்கை கடற்படை',
    },
    caption: {
      en: 'Sri Lanka Navy sailors patrolling Sri Lanka’s coastal waters aboard fast naval craft.',
      si: 'දිවයින වටා සාගර තීරය ආරක්ෂා කරමින් මුර සංචාරයේ යෙදෙන ශ්‍රී ලංකා නාවික හමුදා විරුවන්.',
      ta: 'இலங்கைக் கடற்பரப்பைப் பாதுகாத்து ரோந்து செல்லும் இலங்கை கடற்படை வீரர்கள்.',
    },
  },
  {
    src: '/src/assets/images/real/airforce_mi24.jpg',
    force: 'Air Force',
    branch: {
      en: 'Sri Lanka Air Force',
      si: 'ශ්‍රී ලංකා ගුවන් හමුදාව',
      ta: 'இலங்கை விமானப்படை',
    },
    caption: {
      en: 'Sri Lanka Air Force attack helicopter supporting forward ground troops and rescue flights.',
      si: 'පාබල හමුදා වෙත ගුවන් සහාය සහ හදිසි ප්‍රවාහන සේවා සපයන ශ්‍රී ලංකා ගුවන් හමුදා යානය.',
      ta: 'தரைப்படைகளுக்கு வான்வழி ஆதரவு வழங்கும் இலங்கை விமானப்படை ஹெலிகொப்டர்.',
    },
  },
  {
    src: '/src/assets/images/real/police_convoy.jpg',
    force: 'Police',
    branch: {
      en: 'Sri Lanka Police — Special Task Force',
      si: 'ශ්‍රී ලංකා පොලිසිය — විශේෂ කාර්ය බලකාය',
      ta: 'இலங்கை காவல்துறை — விசேட அதிரடிப்படை',
    },
    caption: {
      en: 'Sri Lanka Police and Special Task Force personnel protecting communities and border roads.',
      si: 'ජනතාවගේ සහ මායිම් ගම්මානවල ආරක්ෂාව තහවුරු කරන ශ්‍රී ලංකා පොලිස් සහ විශේෂ කාර්ය බලකා නිලධාරීන්.',
      ta: 'மக்களையும் எல்லைக் கிராமங்களையும் பாதுகாக்கும் இலங்கை காவல்துறை மற்றும் விசேட அதிரடிப்படை.',
    },
  },
];

interface HeroSectionProps {
  t: UIStrings;
  language: Language;
  heroCount: number;
  medalCount: number;
  onExploreRoll: () => void;
  onViewMedals: () => void;
  onSelectForce?: (force: ForceBranch) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  t,
  language,
  heroCount,
  medalCount,
  onExploreRoll,
  onViewMedals,
  onSelectForce,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SOLDIER_SLIDES.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + SOLDIER_SLIDES.length) % SOLDIER_SLIDES.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % SOLDIER_SLIDES.length);
  };

  const currentSlide = SOLDIER_SLIDES[activeIndex];

  return (
    <section className="relative overflow-hidden border-b border-[#E5DDD0] bg-[#FBF9F5]">
      {/* Subtle Sri Lankan National Flag Backdrop */}
      <SriLankaFlagBackdrop className="absolute inset-0 z-0" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Asymmetric Split Hero (items-stretch for balanced two-column presence) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#00534E] mb-4">
                {t.hero.kicker}
              </p>

              <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.12] font-semibold text-[#181615] text-balance">
                {t.hero.headline}
              </h1>

              {/* Ceremonial Sri Lanka Flag Divider Line */}
              <div className="mt-6 mb-6 flex items-center gap-1.5" aria-hidden="true">
                <span className="h-0.5 w-6 bg-[#00534E]" />
                <span className="h-0.5 w-6 bg-[#D96B00]" />
                <span className="h-0.5 w-16 bg-[#8D153A]" />
                <span className="h-0.5 w-8 bg-[#E5A928]" />
              </div>

              <p className="text-base sm:text-[17px] leading-[1.7] text-[#3A3530] max-w-xl">
                {t.hero.subheadline}
              </p>
            </div>

            <div className="mt-8 pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreRoll}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#FBF9F5] bg-[#8D153A] hover:bg-[#690E2B] rounded-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8D153A]"
              >
                <span>{t.hero.exploreCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onViewMedals}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#181615] bg-white/85 border border-[#D4CBB8] hover:border-[#00534E] hover:text-[#00534E] rounded-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00534E]"
              >
                <span>{t.nav.medals}</span>
              </button>
            </div>
          </div>

          {/* Sri Lanka Soldiers Photo Slider */}
          <div className="lg:col-span-6">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              role="region"
              aria-roledescription="carousel"
              aria-label="Sri Lankan Armed Forces and Police photo gallery"
              className="relative h-72 sm:h-96 lg:h-full min-h-[380px] rounded-sm overflow-hidden border border-[#D4CBB8] bg-[#181615] group"
            >
              {SOLDIER_SLIDES.map((slide, idx) => (
                <div
                  key={slide.src}
                  aria-hidden={idx !== activeIndex}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <ArchivalImage
                    src={slide.src}
                    alt={slide.caption[language]}
                    fallbackTitle={slide.branch[language]}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              ))}

              {/* Top-Right Slide Counter */}
              <div className="absolute top-3.5 right-3.5 z-20 px-2.5 py-1 bg-[#181615]/75 backdrop-blur-xs border border-white/15 rounded-sm font-mono text-[11px] text-[#FBF9F5] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(SOLDIER_SLIDES.length).padStart(2, '0')}
              </div>

              {/* Left / Right Controls */}
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous soldier photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-sm bg-[#181615]/70 hover:bg-[#8D153A] text-[#FBF9F5] border border-white/20 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E5A928]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Next soldier photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-sm bg-[#181615]/70 hover:bg-[#8D153A] text-[#FBF9F5] border border-white/20 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E5A928]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Bottom Caption + Slide Indicator Bars */}
              <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <ForceEmblem force={currentSlide.force} className="w-8 h-8 shrink-0" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5A928]">
                    {currentSlide.branch[language]}
                  </p>
                </div>
                <p className="mt-1.5 font-serif italic text-sm sm:text-base text-[#FBF9F5]/95 leading-snug">
                  {currentSlide.caption[language]}
                </p>

                <div className="mt-3.5 flex items-center gap-1.5" role="tablist" aria-label="Choose slide">
                  {SOLDIER_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`Slide ${idx + 1}: ${slide.branch[language]}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-1.5 rounded-xs transition-all duration-200 cursor-pointer ${
                        idx === activeIndex
                          ? 'w-7 bg-[#E5A928]'
                          : 'w-3 bg-white/40 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 3-Column Memorial Strip Below the Split */}
        <div className="mt-10 pt-8 border-t border-[#E5DDD0] grid grid-cols-3 gap-4 sm:gap-8">
          <div>
            <p className="text-xs tracking-wider uppercase text-[#665F57]">
              {t.hero.metrics.forcesTitle}
            </p>
            <p className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#00534E] tabular-nums">
              {t.hero.metrics.forcesValue}
            </p>
          </div>
          <div>
            <p className="text-xs tracking-wider uppercase text-[#665F57]">
              {t.hero.metrics.profilesTitle}
            </p>
            <p className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#181615] tabular-nums">
              {String(heroCount).padStart(2, '0')}
            </p>
          </div>
          <div>
            <p className="text-xs tracking-wider uppercase text-[#665F57]">
              {t.hero.metrics.medalsTitle}
            </p>
            <p className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#B47B12] tabular-nums">
              {String(medalCount).padStart(2, '0')}
            </p>
          </div>
        </div>

        {/* Official Sri Lankan Forces Badges Bar */}
        <div className="mt-8 pt-6 border-t border-[#E5DDD0]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#665F57] mb-4">
            {t.hero.badgesTitle}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {FORCE_BADGE_SHOWCASE.map((item) => (
              <button
                key={item.force}
                type="button"
                onClick={() => onSelectForce?.(item.force)}
                className="group text-left p-3.5 bg-white/90 hover:bg-white border border-[#E5DDD0] hover:border-[#8D153A]/60 rounded-sm flex items-center gap-3.5 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8D153A]"
              >
                <ForceEmblem
                  force={item.force}
                  framed={false}
                  className="w-14 h-14 p-1 rounded-sm border border-[#EFEAE0] group-hover:border-[#E5A928] transition-colors"
                />
                <div className="min-w-0">
                  <p className="font-serif text-sm sm:text-[15px] font-semibold text-[#181615] group-hover:text-[#8D153A] transition-colors leading-snug">
                    {FORCE_LABELS[item.force][language]}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#665F57] leading-snug line-clamp-2">
                    {item.motto[language]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
