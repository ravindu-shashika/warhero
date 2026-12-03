import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import type { ForceBranch, HeroProfile, Language } from '../types/memorial';
import type { UIStrings } from '../i18n/translations';
import { FORCE_LABELS } from '../i18n/translations';
import { MEDALS } from '../data/medals';
import { ArchivalImage, ForceEmblem, MedalVector } from './CeremonialVisuals';

export type ForceFilter = 'All' | ForceBranch;

const FEATURED_HERO_IDS = [
  'gamini-kularatne',
  'wd-jayathilake',
  'denzil-kobbekaduwa',
  'vijaya-wimalaratne',
  'janaka-perera',
  'clancy-fernando',
];

const PAGE_SIZE = 18;

interface HonorRollSectionProps {
  heroes: HeroProfile[];
  language: Language;
  t: UIStrings;
  onSelectHero: (hero: HeroProfile) => void;
  forceFilter?: ForceFilter;
  onForceFilterChange?: (force: ForceFilter) => void;
  mode?: 'preview' | 'full';
  onViewMore?: () => void;
}

export const HonorRollSection: React.FC<HonorRollSectionProps> = ({
  heroes,
  language,
  t,
  onSelectHero,
  forceFilter: controlledForceFilter,
  onForceFilterChange,
  mode = 'full',
  onViewMore,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [internalForceFilter, setInternalForceFilter] = useState<ForceFilter>('All');
  const [regimentFilter, setRegimentFilter] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const forceFilter = controlledForceFilter ?? internalForceFilter;

  useEffect(() => {
    if (controlledForceFilter !== undefined) {
      setRegimentFilter('All');
      setCurrentPage(1);
    }
  }, [controlledForceFilter]);

  const uniqueRegiments = useMemo(() => {
    const map = new Map<string, string>();
    heroes.forEach((hero) => {
      if (forceFilter === 'All' || hero.force === forceFilter) {
        map.set(hero.regiment.en, hero.regiment[language]);
      }
    });
    return Array.from(map.entries());
  }, [heroes, forceFilter, language]);

  const filteredHeroes = useMemo(() => {
    if (mode === 'preview') {
      const picked: HeroProfile[] = [];
      for (const id of FEATURED_HERO_IDS) {
        const match = heroes.find((h) => h.id === id);
        if (match) picked.push(match);
      }
      if (picked.length < 6) {
        for (const h of heroes) {
          if (picked.length >= 6) break;
          if (!picked.some((p) => p.id === h.id)) picked.push(h);
        }
      }
      return picked.slice(0, 6);
    }

    const q = searchQuery.trim().toLowerCase();
    return heroes.filter((hero) => {
      if (forceFilter !== 'All' && hero.force !== forceFilter) return false;
      if (regimentFilter !== 'All' && hero.regiment.en !== regimentFilter) return false;
      if (!q) return true;

      const searchable = [
        hero.name.en,
        hero.name.si,
        hero.name.ta,
        hero.rank.en,
        hero.rank.si,
        hero.rank.ta,
        hero.regiment.en,
        hero.regiment.si,
        hero.regiment.ta,
        hero.school.en,
        hero.school.si,
        hero.school.ta,
        hero.hometown.village.en,
        hero.hometown.village.si,
        hero.hometown.village.ta,
        hero.hometown.city.en,
        hero.hometown.city.si,
        hero.hometown.city.ta,
        hero.serviceNumber,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(q);
    });
  }, [heroes, forceFilter, regimentFilter, searchQuery, mode]);

  const totalPages = Math.max(1, Math.ceil(filteredHeroes.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const displayedHeroes = useMemo(() => {
    if (mode === 'preview') return filteredHeroes;
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredHeroes.slice(start, start + PAGE_SIZE);
  }, [filteredHeroes, mode, safePage]);

  const handleForceChange = (nextForce: ForceFilter) => {
    setInternalForceFilter(nextForce);
    onForceFilterChange?.(nextForce);
    setRegimentFilter('All');
    setCurrentPage(1);
  };

  const handleRegimentChange = (nextRegiment: string) => {
    setRegimentFilter(nextRegiment);
    setCurrentPage(1);
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    setCurrentPage(1);
  };

  const resetAll = () => {
    setSearchQuery('');
    setInternalForceFilter('All');
    onForceFilterChange?.('All');
    setRegimentFilter('All');
    setCurrentPage(1);
  };

  const goToPage = (page: number) => {
    const next = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const forceOptions: { value: ForceFilter; label: string }[] = [
    { value: 'All', label: t.honorRoll.selectForce },
    { value: 'Army', label: t.honorRoll.army },
    { value: 'Navy', label: t.honorRoll.navy },
    { value: 'Air Force', label: t.honorRoll.airForce },
    { value: 'Police', label: t.honorRoll.police },
  ];

  // Generate clean page numbers window for pagination
  const pageNumbers = useMemo(() => {
    const pages: number[] = [];
    const maxButtons = 5;
    let start = Math.max(1, safePage - 2);
    const end = Math.min(totalPages, start + maxButtons - 1);
    start = Math.max(1, end - maxButtons + 1);
    for (let p = start; p <= end; p++) {
      pages.push(p);
    }
    return pages;
  }, [safePage, totalPages]);

  return (
    <section id="honor-roll" className="py-14 lg:py-18 bg-[#FBF9F5] border-b border-[#E5DDD0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#00534E] mb-3">
              {t.honorRoll.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#181615] text-balance">
              {t.honorRoll.title}
            </h2>
            <p className="mt-3 text-base leading-[1.7] text-[#4A443E]">
              {mode === 'preview'
                ? t.honorRoll.featuredSubtitle.replace('{count}', String(heroes.length))
                : t.honorRoll.subtitle}
            </p>
          </div>

          {mode === 'preview' && onViewMore && (
            <button
              type="button"
              onClick={onViewMore}
              className="hidden md:inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-wide text-[#8D153A] bg-white hover:bg-[#8D153A] hover:text-[#FBF9F5] border border-[#8D153A]/50 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.honorRoll.viewMoreCta.replace('{count}', String(heroes.length))}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Full Page Mode: Filter & Search Toolbar */}
        {mode === 'full' && (
          <div className="mt-8 pb-6 border-b border-[#E5DDD0] space-y-4">
            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
              {/* Search Input */}
              <div className="relative flex-1 min-w-[240px]">
                <Search className="w-4 h-4 text-[#665F57] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder={t.honorRoll.searchPlaceholder}
                  className="w-full h-11 pl-10 pr-9 text-sm bg-white border border-[#D4CBB8] rounded-sm text-[#181615] placeholder:text-[#78716C] focus:outline-none focus:border-[#8D153A]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => handleSearchChange('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#665F57] hover:text-[#181615]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Side Selection Boxes: Select Force + Regiment */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <select
                  aria-label={t.honorRoll.selectForce}
                  value={forceFilter}
                  onChange={(e) => handleForceChange(e.target.value as ForceFilter)}
                  className="h-11 px-3.5 text-sm bg-white border border-[#D4CBB8] rounded-sm text-[#181615] focus:outline-none focus:border-[#8D153A] min-w-[180px]"
                >
                  {forceOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by Regiment"
                  value={regimentFilter}
                  onChange={(e) => handleRegimentChange(e.target.value)}
                  className="h-11 px-3.5 text-sm bg-white border border-[#D4CBB8] rounded-sm text-[#181615] focus:outline-none focus:border-[#8D153A] max-w-full sm:w-[240px]"
                >
                  <option value="All">{t.honorRoll.regimentFilterAll}</option>
                  {uniqueRegiments.map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#665F57] tabular-nums">
              <span>{t.honorRoll.resultsCount.replace('{count}', String(filteredHeroes.length))}</span>
              {totalPages > 1 && (
                <span>
                  {t.honorRoll.paginationStatus
                    .replace('{current}', String(safePage))
                    .replace('{total}', String(totalPages))}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Heroes Archive Grid */}
        {displayedHeroes.length === 0 ? (
          <div className="py-16 text-center border border-[#E5DDD0] bg-[#F3EFE6]/40 mt-8 rounded-sm">
            <p className="text-base text-[#4A443E]">{t.honorRoll.noResults}</p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-4 px-5 py-2.5 text-xs font-semibold text-[#FBF9F5] bg-[#181615] hover:bg-[#8D153A] rounded-sm transition-colors cursor-pointer"
            >
              {t.honorRoll.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedHeroes.map((hero) => (
              <article
                key={hero.id}
                className="group bg-white border border-[#E5DDD0] hover:border-[#8D153A]/60 rounded-sm flex flex-col justify-between transition-colors duration-150 overflow-hidden"
              >
                {/* Soldier Portrait Frame */}
                <button
                  type="button"
                  onClick={() => onSelectHero(hero)}
                  aria-label={`${t.honorRoll.readBiography}: ${hero.name[language]}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#181615] cursor-pointer block text-left focus-visible:outline-2 focus-visible:outline-[#8D153A]"
                >
                  <ArchivalImage
                    src={hero.portraitImage}
                    alt={`${hero.rank[language]} ${hero.name[language]}`}
                    fallbackTitle={hero.name[language]}
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                      hero.portraitCropClass ?? 'object-top'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-[#FBF9F5]">
                    <div className="flex items-center gap-2 min-w-0">
                      <ForceEmblem force={hero.force} className="w-7 h-7 shrink-0" />
                      <span className="text-xs font-medium tracking-wide truncate">
                        {FORCE_LABELS[hero.force][language]}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#E5DDD0] tabular-nums shrink-0">
                      {hero.serviceNumber}
                    </span>
                  </div>
                </button>

                <div className="p-6 flex-1 flex flex-col">
                  {/* Rank + Full Name + Regiment */}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#B47B12]">
                      {hero.rank[language]}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#181615] leading-snug">
                      {hero.name[language]}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#665F57] line-clamp-2">
                      {hero.regiment[language]} · {hero.hometown.village[language]},{' '}
                      {hero.hometown.city[language]}
                    </p>
                  </div>

                  {/* Key Biographical Metadata */}
                  <dl className="mt-5 pt-4 border-t border-[#EFEAE0] space-y-2 text-xs">
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-[#665F57] shrink-0">{t.honorRoll.schoolLabel}</dt>
                      <dd className="text-[#181615] font-medium text-right truncate">
                        {hero.school[language]}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-[#665F57] shrink-0">{t.honorRoll.enlistedLabel}</dt>
                      <dd className="font-mono text-[#00534E] font-medium tabular-nums">
                        {hero.enlistmentDate}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-[#665F57] shrink-0">{t.honorRoll.sacrificeLabel}</dt>
                      <dd className="font-mono text-[#8D153A] font-medium tabular-nums">
                        {hero.dateOfSacrifice}
                      </dd>
                    </div>
                  </dl>

                  {/* Valor Ribbons & Unboxed Medal Names */}
                  <div className="mt-5 pt-4 border-t border-[#EFEAE0]">
                    <div className="flex items-center gap-2 flex-wrap">
                      {hero.medals.slice(0, 4).map((medalId) => (
                        <MedalVector key={medalId} medal={MEDALS[medalId]} compact />
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-[#665F57] leading-relaxed">
                      {hero.medals.map((id) => MEDALS[id].code).join(' · ')}
                    </p>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-6 py-4 bg-[#FBF9F5] border-t border-[#EFEAE0]">
                  <button
                    type="button"
                    onClick={() => onSelectHero(hero)}
                    className="w-full min-h-[44px] inline-flex items-center justify-between px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#181615] bg-white border border-[#D4CBB8] group-hover:border-[#8D153A] group-hover:text-[#8D153A] rounded-sm transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8D153A]"
                  >
                    <span>{t.honorRoll.readBiography}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Preview Mode: Prominent View More CTA */}
        {mode === 'preview' && onViewMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={onViewMore}
              className="inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold tracking-wide text-[#FBF9F5] bg-[#8D153A] hover:bg-[#690E2B] rounded-sm transition-colors duration-150 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8D153A]"
            >
              <span>{t.honorRoll.viewMoreCta.replace('{count}', String(heroes.length))}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Full Mode: Clean Pagination Bar */}
        {mode === 'full' && totalPages > 1 && (
          <nav
            aria-label="Honor Roll Pagination"
            className="mt-12 pt-8 border-t border-[#E5DDD0] flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <p className="text-xs text-[#665F57] tabular-nums">
              {t.honorRoll.paginationStatus
                .replace('{current}', String(safePage))
                .replace('{total}', String(totalPages))}
            </p>

            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => goToPage(safePage - 1)}
                className="h-10 px-3.5 inline-flex items-center gap-1.5 text-xs font-medium bg-white border border-[#D4CBB8] text-[#181615] hover:border-[#8D153A] hover:text-[#8D153A] disabled:opacity-40 disabled:pointer-events-none rounded-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{t.honorRoll.paginationPrev}</span>
              </button>

              {pageNumbers[0] > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => goToPage(1)}
                    className="w-10 h-10 text-xs font-mono tabular-nums bg-white border border-[#D4CBB8] text-[#181615] hover:border-[#8D153A] rounded-sm cursor-pointer"
                  >
                    1
                  </button>
                  {pageNumbers[0] > 2 && <span className="px-1 text-xs text-[#665F57]">…</span>}
                </>
              )}

              {pageNumbers.map((p) => {
                const active = p === safePage;
                return (
                  <button
                    key={p}
                    type="button"
                    aria-current={active ? 'page' : undefined}
                    onClick={() => goToPage(p)}
                    className={`w-10 h-10 text-xs font-mono tabular-nums rounded-sm border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#8D153A] border-[#8D153A] text-[#FBF9F5] font-semibold'
                        : 'bg-white border-[#D4CBB8] text-[#181615] hover:border-[#8D153A] hover:text-[#8D153A]'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}

              {pageNumbers[pageNumbers.length - 1] < totalPages && (
                <>
                  {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
                    <span className="px-1 text-xs text-[#665F57]">…</span>
                  )}
                  <button
                    type="button"
                    onClick={() => goToPage(totalPages)}
                    className="w-10 h-10 text-xs font-mono tabular-nums bg-white border border-[#D4CBB8] text-[#181615] hover:border-[#8D153A] rounded-sm cursor-pointer"
                  >
                    {totalPages}
                  </button>
                </>
              )}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => goToPage(safePage + 1)}
                className="h-10 px-3.5 inline-flex items-center gap-1.5 text-xs font-medium bg-white border border-[#D4CBB8] text-[#181615] hover:border-[#8D153A] hover:text-[#8D153A] disabled:opacity-40 disabled:pointer-events-none rounded-sm transition-colors cursor-pointer"
              >
                <span>{t.honorRoll.paginationNext}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </nav>
        )}
      </div>
    </section>
  );
};
