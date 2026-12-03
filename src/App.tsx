import { useEffect, useLayoutEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, Award, MessageSquareHeart } from 'lucide-react';
import { HEROES } from './data/heroes';
import { MEDAL_LIST } from './data/medals';
import { UI_TRANSLATIONS } from './i18n/translations';
import type { HeroProfile, Language, TributeNote } from './types/memorial';
import { HeaderAndRibbon, type MemorialRoute } from './components/HeaderAndRibbon';
import { HeroSection } from './components/HeroSection';
import { HonorRollSection, type ForceFilter } from './components/HonorRollSection';
import { HeroDetailPage } from './components/HeroDetailPage';
import { MedalsSection } from './components/MedalsSection';
import { TributeWallSection } from './components/TributeWallSection';
import { NationalHonorRibbon } from './components/CeremonialVisuals';

const SEED_TRIBUTES: TributeNote[] = [
  {
    id: 'seed-1',
    author: 'Nihal Wijesinghe',
    city: 'Kandy',
    language: 'en',
    message:
      'Every peaceful morning we walk under a free sky is owed to the quiet courage of the men and women who stood watch at the front lines. Forever remembered.',
    timestamp: '2026-11-28',
  },
  {
    id: 'seed-2',
    author: 'සඳුනි රත්නායක',
    city: 'කුරුණෑගල',
    language: 'si',
    message:
      'මව්බිමේ නිදහස වෙනුවෙන් තම තාරුණ්‍යය සහ ජීවිතය පූජා කළ සියලුම වීරෝදාර රණවිරුවන්ට හදපිරි ගෞරවය සහ උපහාරය පුද කරමු.',
    timestamp: '2026-11-29',
  },
  {
    id: 'seed-3',
    author: 'அருள்நாதன் சிவகுமார்',
    city: 'யாழ்ப்பாணம்',
    language: 'ta',
    message:
      'நாட்டின் அமைதிக்காகத் தம் உயிரை அர்ப்பணித்த வீரர்களின் தியாகம் எப்போதும் மரியாதையுடன் நினைவுகூரப்படும்.',
    timestamp: '2026-11-30',
  },
];

const STORAGE_TRIBUTES_KEY = 'ranaviru_tributes_v1';
const STORAGE_LANG_KEY = 'ranaviru_language_v1';

interface ParsedRoute {
  route: MemorialRoute | 'hero';
  heroId: string | null;
}

function parseRouteFromHash(): ParsedRoute {
  const hash = window.location.hash;
  if (hash.startsWith('#/hero/')) {
    const heroId = decodeURIComponent(hash.slice('#/hero/'.length)) || null;
    if (heroId) return { route: 'hero', heroId };
  }
  if (hash === '#/honor-roll') return { route: 'honor-roll', heroId: null };
  if (hash === '#/medals') return { route: 'medals', heroId: null };
  if (hash === '#/tribute') return { route: 'tribute', heroId: null };
  return { route: 'home', heroId: null };
}

function hashForRoute(page: MemorialRoute): string {
  if (page === 'honor-roll') return '#/honor-roll';
  if (page === 'medals') return '#/medals';
  if (page === 'tribute') return '#/tribute';
  return '#/';
}

function scrollToTopInstant() {
  if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'en' || saved === 'si' || saved === 'ta') return saved;
    } catch {
      // ignore storage failure
    }
    return 'en';
  });

  const [tributes, setTributes] = useState<TributeNote[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TRIBUTES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return SEED_TRIBUTES;
  });

  const [routeState, setRouteState] = useState<ParsedRoute>(() => parseRouteFromHash());
  const [selectedForce, setSelectedForce] = useState<ForceFilter>('All');

  useEffect(() => {
    const syncFromUrl = () => {
      setRouteState(parseRouteFromHash());
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  useLayoutEffect(() => {
    scrollToTopInstant();
    const rafId = requestAnimationFrame(() => {
      scrollToTopInstant();
    });
    return () => cancelAnimationFrame(rafId);
  }, [routeState.route, routeState.heroId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // ignore
    }
    document.documentElement.lang = language;
  }, [language]);

  const activeHero =
    routeState.route === 'hero' && routeState.heroId
      ? HEROES.find((h) => h.id === routeState.heroId) ?? null
      : null;

  const navigateToPage = (page: MemorialRoute) => {
    const targetHash = hashForRoute(page);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search + targetHash);
    }
    setRouteState({ route: page, heroId: null });
    scrollToTopInstant();
  };

  const openHeroPage = (hero: HeroProfile) => {
    const targetHash = `#/hero/${encodeURIComponent(hero.id)}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search + targetHash);
    }
    setRouteState({ route: 'hero', heroId: hero.id });
    scrollToTopInstant();
  };

  const handleAddTribute = (author: string, city: string, message: string) => {
    const newNote: TributeNote = {
      id: `tribute-${Date.now()}`,
      author,
      city,
      language,
      message,
      timestamp: new Date().toISOString().slice(0, 10),
    };
    setTributes((prev) => {
      const next = [newNote, ...prev];
      try {
        localStorage.setItem(STORAGE_TRIBUTES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const t = UI_TRANSLATIONS[language];

  const renderPageBreadcrumb = (pageLabel: string) => (
    <div className="bg-[#F3EFE6]/75 border-b border-[#E5DDD0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigateToPage('home')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#181615] hover:text-[#8D153A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.honorRoll.backToHome}</span>
        </button>
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#665F57] truncate">
          {pageLabel}
        </span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#181615]">
      <HeaderAndRibbon
        language={language}
        onLanguageChange={setLanguage}
        t={t}
        activeRoute={activeHero ? 'hero' : routeState.route}
        onNavigatePage={navigateToPage}
      />

      <main className="flex-1">
        {activeHero ? (
          <HeroDetailPage
            key={activeHero.id}
            hero={activeHero}
            heroes={HEROES}
            language={language}
            t={t}
            onBack={() => navigateToPage('honor-roll')}
            onSelectHero={openHeroPage}
          />
        ) : routeState.route === 'honor-roll' ? (
          <>
            {renderPageBreadcrumb(t.nav.honorRoll)}
            <HonorRollSection
              mode="full"
              heroes={HEROES}
              language={language}
              t={t}
              onSelectHero={openHeroPage}
              forceFilter={selectedForce}
              onForceFilterChange={setSelectedForce}
            />
          </>
        ) : routeState.route === 'medals' ? (
          <>
            {renderPageBreadcrumb(t.nav.medals)}
            <MedalsSection medals={MEDAL_LIST} language={language} t={t} />
          </>
        ) : routeState.route === 'tribute' ? (
          <>
            {renderPageBreadcrumb(t.nav.tributeWall)}
            <TributeWallSection
              language={language}
              t={t}
              tributes={tributes}
              onAddTribute={handleAddTribute}
            />
          </>
        ) : (
          <>
            <HeroSection
              t={t}
              language={language}
              heroCount={HEROES.length}
              medalCount={MEDAL_LIST.length}
              onExploreRoll={() => navigateToPage('honor-roll')}
              onViewMedals={() => navigateToPage('medals')}
              onSelectForce={(force) => {
                setSelectedForce(force);
                navigateToPage('honor-roll');
              }}
            />

            <HonorRollSection
              mode="preview"
              heroes={HEROES}
              language={language}
              t={t}
              onSelectHero={openHeroPage}
              onViewMore={() => navigateToPage('honor-roll')}
            />

            {/* Dedicated Pages Directory Strip on Home */}
            <section className="py-14 lg:py-18 bg-[#F3EFE6]/70 border-b border-[#E5DDD0]">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
                <div className="max-w-2xl mb-8">
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#00534E] mb-2">
                    {t.pages.sectionsKicker}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#181615]">
                    {t.pages.sectionsTitle}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Medals & Honors Dedicated Page Card */}
                  <div className="p-6 sm:p-8 bg-white border border-[#E5DDD0] hover:border-[#8D153A]/60 rounded-sm flex flex-col justify-between transition-colors">
                    <div>
                      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#EFEAE0]">
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B47B12]">
                          {t.medalsSection.kicker}
                        </span>
                        <Award className="w-5 h-5 text-[#B47B12]" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-serif text-2xl font-semibold text-[#181615]">
                        {t.medalsSection.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4A443E]">
                        {t.pages.medalsSummary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#EFEAE0]">
                      <button
                        type="button"
                        onClick={() => navigateToPage('medals')}
                        className="w-full min-h-[44px] inline-flex items-center justify-between px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#181615] bg-[#FBF9F5] hover:bg-[#8D153A] hover:text-[#FBF9F5] border border-[#D4CBB8] hover:border-[#8D153A] rounded-sm transition-colors cursor-pointer"
                      >
                        <span>{t.pages.medalsCardCta}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>
                    </div>
                  </div>

                  {/* Tribute Wall Dedicated Page Card */}
                  <div className="p-6 sm:p-8 bg-[#181615] text-[#FBF9F5] border border-[#2D2825] hover:border-[#E5A928]/60 rounded-sm flex flex-col justify-between transition-colors">
                    <div>
                      <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/12">
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#E5A928]">
                          {t.tributeSection.kicker}
                        </span>
                        <MessageSquareHeart className="w-5 h-5 text-[#E5A928]" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-serif text-2xl font-semibold text-[#FBF9F5]">
                        {t.tributeSection.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#D4CBB8]">
                        {t.pages.tributeSummary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/12">
                      <button
                        type="button"
                        onClick={() => navigateToPage('tribute')}
                        className="w-full min-h-[44px] inline-flex items-center justify-between px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#181615] bg-[#C69839] hover:bg-[#D9AC4F] rounded-sm transition-colors cursor-pointer"
                      >
                        <span>{t.pages.tributeCardCta}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="bg-[#12100F] text-[#B8AFA3] border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <p className="font-serif text-lg text-[#FBF9F5]">{t.brandTitle}</p>
            <p className="text-xs leading-relaxed text-[#9C948A]">{t.footer.dedication}</p>
          </div>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#D4CBB8] hover:text-[#FBF9F5] border-b border-transparent hover:border-[#E5A928] pb-0.5 whitespace-nowrap shrink-0 transition-colors"
          >
            <ArrowUp
              className="w-3.5 h-3.5 text-[#E5A928] transition-transform duration-150 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            <span>{t.footer.backToTop}</span>
          </a>
        </div>
        <NationalHonorRibbon />
      </footer>
    </div>
  );
}
