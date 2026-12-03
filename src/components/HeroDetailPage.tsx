import React, { useLayoutEffect } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import type { HeroProfile, Language } from '../types/memorial';
import type { UIStrings } from '../i18n/translations';
import { FORCE_LABELS } from '../i18n/translations';
import { MEDALS } from '../data/medals';
import {
  ArchivalImage,
  ForceEmblem,
  MedalVector,
  NationalHonorRibbon,
  SriLankaFlagBackdrop,
} from './CeremonialVisuals';

interface HeroDetailPageProps {
  hero: HeroProfile;
  heroes: HeroProfile[];
  language: Language;
  t: UIStrings;
  onBack: () => void;
  onSelectHero: (hero: HeroProfile) => void;
}

export const HeroDetailPage: React.FC<HeroDetailPageProps> = ({
  hero,
  heroes,
  language,
  t,
  onBack,
  onSelectHero,
}) => {
  const currentIdx = heroes.findIndex((h) => h.id === hero.id);
  const prevHero = heroes[(currentIdx - 1 + heroes.length) % heroes.length];
  const nextHero = heroes[(currentIdx + 1) % heroes.length];

  const serviceDurationText = (() => {
    const start = new Date(`${hero.enlistmentDate}T00:00:00Z`);
    const end = new Date(`${hero.dateOfSacrifice}T00:00:00Z`);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
      return '—';
    }
    let years = end.getUTCFullYear() - start.getUTCFullYear();
    let months = end.getUTCMonth() - start.getUTCMonth();
    if (end.getUTCDate() < start.getUTCDate()) {
      months -= 1;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    years = Math.max(0, years);
    months = Math.max(0, months);

    if (language === 'si') {
      const yPart = years > 0 ? `${t.dossier.years} ${years}` : '';
      const mPart = months > 0 ? `${t.dossier.months} ${months}` : '';
      return [yPart, mPart].filter(Boolean).join(', ') || `${t.dossier.months} 1`;
    }

    const yLabel = years === 1 ? t.dossier.yearSingular : t.dossier.years;
    const mLabel = months === 1 ? t.dossier.monthSingular : t.dossier.months;
    const yPart = years > 0 ? `${years} ${yLabel}` : '';
    const mPart = months > 0 ? `${months} ${mLabel}` : '';
    return [yPart, mPart].filter(Boolean).join(', ') || `< 1 ${t.dossier.monthSingular}`;
  })();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [hero.id]);

  return (
    <article className="relative bg-[#FBF9F5] min-h-screen">
      {/* Subtle Background Flag Texture */}
      <SriLankaFlagBackdrop className="absolute inset-x-0 top-0 h-[520px] z-0" />

      {/* Page Top Breadcrumb & Service Strip */}
      <div className="relative z-10 border-b border-[#E5DDD0] bg-[#FBF9F5]/85 backdrop-blur-xs">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#181615] bg-white border border-[#D4CBB8] hover:border-[#8D153A] hover:text-[#8D153A] rounded-sm transition-colors cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.dossier.backToRoll}</span>
          </button>

          <div className="flex items-center gap-2.5 text-xs text-[#4A443E]">
            <ForceEmblem force={hero.force} className="w-7 h-7" />
            <span className="font-mono font-medium tabular-nums">{hero.serviceNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{FORCE_LABELS[hero.force][language]}</span>
          </div>
        </div>
      </div>

      {/* Main Dedicated Biography Page Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-12">
        {/* Ceremonial Hero Header with Soldier Portrait */}
        <header className="bg-white/95 border border-[#E5DDD0] rounded-sm overflow-hidden">
          <NationalHonorRibbon />
          <div className="p-6 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
            <div className="w-32 sm:w-40 aspect-[3/4] shrink-0 overflow-hidden rounded-sm border border-[#D4CBB8] bg-[#181615]">
              <ArchivalImage
                src={hero.portraitImage}
                alt={`${hero.rank[language]} ${hero.name[language]}`}
                fallbackTitle={hero.name[language]}
                className={`w-full h-full object-cover ${hero.portraitCropClass ?? 'object-top'}`}
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00534E]">
                {hero.rank[language]} · {hero.regiment[language]}
              </p>
              <h1 className="mt-2.5 font-serif text-3xl sm:text-5xl font-semibold text-[#181615] leading-[1.12] text-balance">
                {hero.name[language]}
              </h1>
              <p className="mt-3 font-serif italic text-lg sm:text-xl text-[#4A443E]">
                {hero.honorificTitle[language]}
              </p>
            </div>

            <div className="hidden md:flex flex-col items-center shrink-0 pl-4 border-l border-[#EFEAE0]">
              <ForceEmblem
                force={hero.force}
                framed={false}
                className="w-20 h-20 p-1.5 rounded-sm border border-[#E5DDD0]"
              />
              <span className="mt-2 text-[11px] font-medium text-[#665F57] text-center max-w-[120px]">
                {FORCE_LABELS[hero.force][language]}
              </span>
            </div>
          </div>
        </header>

        {/* Full Accession Record Grid */}
        <div className="bg-white border border-[#E5DDD0] rounded-sm p-6 sm:p-8">
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-10 text-sm">
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 border-b border-[#E5DDD0]">
              <dt className="text-xs uppercase tracking-wider text-[#665F57]">
                {t.dossier.serviceNumber}
              </dt>
              <dd className="sm:col-span-2 font-mono font-medium text-[#181615] tabular-nums">
                {hero.serviceNumber}
              </dd>
            </div>

            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 border-b border-[#E5DDD0]">
              <dt className="text-xs uppercase tracking-wider text-[#665F57]">
                {t.dossier.forceBranch}
              </dt>
              <dd className="sm:col-span-2 font-medium text-[#181615]">
                {FORCE_LABELS[hero.force][language]}
              </dd>
            </div>

            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 border-b border-[#E5DDD0]">
              <dt className="text-xs uppercase tracking-wider text-[#665F57]">
                {t.dossier.regimentUnit}
              </dt>
              <dd className="sm:col-span-2 text-[#181615]">
                <span className="font-semibold block">{hero.regiment[language]}</span>
                <span className="text-xs text-[#665F57]">{hero.battalionOrUnit[language]}</span>
              </dd>
            </div>

            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 border-b border-[#E5DDD0]">
              <dt className="text-xs uppercase tracking-wider text-[#665F57]">
                {t.dossier.schoolTitle}
              </dt>
              <dd className="sm:col-span-2 font-medium text-[#181615]">
                {hero.school[language]}
              </dd>
            </div>

            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 border-b border-[#E5DDD0]">
              <dt className="text-xs uppercase tracking-wider text-[#665F57]">
                {t.dossier.enlistmentDate}
              </dt>
              <dd className="sm:col-span-2 font-mono text-[#00534E] font-medium tabular-nums">
                {hero.enlistmentDate}
              </dd>
            </div>

            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 border-b border-[#E5DDD0]">
              <dt className="text-xs uppercase tracking-wider text-[#665F57]">
                {t.dossier.sacrificeDate}
              </dt>
              <dd className="sm:col-span-2 font-mono text-[#8D153A] font-semibold tabular-nums">
                {hero.dateOfSacrifice}
              </dd>
            </div>

            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 border-b border-[#E5DDD0] md:border-b-0">
              <dt className="text-xs uppercase tracking-wider text-[#665F57]">
                {t.dossier.serviceTime}
              </dt>
              <dd className="sm:col-span-2 font-medium text-[#181615] tabular-nums">
                {serviceDurationText}
              </dd>
            </div>

            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-xs uppercase tracking-wider text-[#665F57]">
                {t.dossier.hometownTitle}
              </dt>
              <dd className="sm:col-span-2 text-[#181615]">
                {hero.hometown.village[language]}, {hero.hometown.city[language]} ·{' '}
                <span className="text-[#665F57]">{hero.hometown.province[language]}</span>
              </dd>
            </div>
          </dl>
        </div>

        {/* Pull Quote */}
        <blockquote className="py-7 border-y border-[#E5DDD0] text-center max-w-3xl mx-auto">
          <p className="font-serif italic text-2xl sm:text-3xl text-[#181615] leading-relaxed">
            {hero.quote[language]}
          </p>
        </blockquote>

        {/* Military Courses & Early Life Two-Column Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <section className="lg:col-span-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#181615] mb-4">
              {t.dossier.earlyLifeTitle}
            </h2>
            <p className="text-base leading-[1.8] text-[#292524] max-w-2xl first-letter:text-4xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#8D153A] first-letter:float-left first-letter:mr-2.5 first-letter:leading-none">
              {hero.earlyLifeAndService[language]}
            </p>
          </section>

          <section className="lg:col-span-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#181615] mb-4">
              {t.dossier.coursesTitle}
            </h2>
            <div className="border border-[#E5DDD0] bg-white rounded-sm divide-y divide-[#EFEAE0]">
              {hero.courses.map((course, index) => (
                <div
                  key={`${hero.id}-course-${index}`}
                  className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#181615]">
                      {String(index + 1).padStart(2, '0')}. {course.name[language]}
                    </p>
                    <p className="mt-0.5 text-xs text-[#665F57]">
                      {course.institution[language]}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#B47B12] font-medium tabular-nums shrink-0">
                    {course.year}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Circumstances of Ultimate Sacrifice */}
        <section className="bg-[#F3EFE6] border border-[#E5DDD0] rounded-sm overflow-hidden">
          <div className="h-1 bg-[#8D153A]" aria-hidden="true" />
          <div className="p-6 sm:p-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#8D153A]">
              {t.dossier.sacrificeTitle}
            </h2>

            <div className="mt-4 pb-4 border-b border-[#D4CBB8] flex flex-wrap gap-x-8 gap-y-2 text-xs sm:text-sm">
              <div>
                <span className="text-[#665F57] uppercase tracking-wider">
                  {t.dossier.operationLabel}:{' '}
                </span>
                <span className="font-semibold text-[#181615]">
                  {hero.circumstancesOfSacrifice.operation[language]}
                </span>
              </div>
              <div>
                <span className="text-[#665F57] uppercase tracking-wider">
                  {t.dossier.locationLabel}:{' '}
                </span>
                <span className="font-semibold text-[#181615]">
                  {hero.circumstancesOfSacrifice.location[language]}
                </span>
              </div>
            </div>

            <p className="mt-5 text-base leading-[1.85] text-[#181615] max-w-3xl">
              {hero.circumstancesOfSacrifice.narrative[language]}
            </p>
          </div>
        </section>

        {/* Medals & Gallantry Decorations */}
        <section>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#181615] mb-2">
            {t.dossier.medalsTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#4A443E] leading-relaxed mb-6 max-w-3xl">
            <span className="font-semibold text-[#181615]">{t.dossier.citationNoteTitle}: </span>
            {hero.medalCitationNote[language]}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {hero.medals.map((medalId) => {
              const medal = MEDALS[medalId];
              return (
                <div
                  key={medalId}
                  className="p-5 bg-white border border-[#E5DDD0] rounded-sm flex items-start gap-4"
                >
                  <MedalVector medal={medal} />
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-[#B47B12] font-semibold">
                      {medal.tierLabel[language]}
                    </p>
                    <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#181615] leading-snug">
                      {medal.name[language]}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#665F57] leading-relaxed">
                      {medal.description[language]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Prev / Next Hero Page Navigation */}
        <nav
          aria-label="Hero biography navigation"
          className="pt-8 border-t border-[#E5DDD0] flex flex-wrap items-center justify-between gap-4"
        >
          <button
            type="button"
            onClick={() => onSelectHero(prevHero)}
            className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-medium text-[#181615] bg-white border border-[#D4CBB8] hover:border-[#8D153A] rounded-sm cursor-pointer min-h-[44px]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>
              {t.dossier.previousHero}: {prevHero.name[language]}
            </span>
          </button>

          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#8D153A] hover:underline cursor-pointer"
          >
            {t.dossier.backToRoll}
          </button>

          <button
            type="button"
            onClick={() => onSelectHero(nextHero)}
            className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-medium text-[#181615] bg-white border border-[#D4CBB8] hover:border-[#8D153A] rounded-sm cursor-pointer min-h-[44px]"
          >
            <span>
              {t.dossier.nextHero}: {nextHero.name[language]}
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </nav>
      </div>
    </article>
  );
};
