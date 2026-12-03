import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language } from '../types/memorial';
import type { UIStrings } from '../i18n/translations';
import { NationalHonorRibbon } from './CeremonialVisuals';

export type MemorialRoute = 'home' | 'honor-roll' | 'medals' | 'tribute';

interface HeaderAndRibbonProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: UIStrings;
  activeRoute: MemorialRoute | 'hero';
  onNavigatePage: (page: MemorialRoute) => void;
}

const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'si', label: 'සිංහල' },
  { code: 'ta', label: 'தமிழ்' },
];

export const HeaderAndRibbon: React.FC<HeaderAndRibbonProps> = ({
  language,
  onLanguageChange,
  t,
  activeRoute,
  onNavigatePage,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { page: MemorialRoute; href: string; label: string }[] = [
    { page: 'home', href: '#/', label: t.nav.home },
    { page: 'honor-roll', href: '#/honor-roll', label: t.nav.honorRoll },
    { page: 'medals', href: '#/medals', label: t.nav.medals },
    { page: 'tribute', href: '#/tribute', label: t.nav.tributeWall },
  ];

  const handleNavClick = (page: MemorialRoute) => {
    setMobileMenuOpen(false);
    onNavigatePage(page);
  };

  return (
    <div id="top" className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E5DDD0]">
      <NationalHonorRibbon />

      {/* Top Navigation & Language Bar */}
      <header className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-serif text-lg sm:text-xl lg:text-2xl font-semibold tracking-tight text-[#181615] hover:text-[#8D153A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8D153A]"
        >
          {t.brandTitle}
        </a>

        {/* Zone 2: Concise single-line page navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4A443E]"
        >
          {navItems.map((item) => {
            const isActive =
              activeRoute === item.page ||
              (activeRoute === 'hero' && item.page === 'honor-roll');
            return (
              <a
                key={item.page}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.page);
                }}
                className={`transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8D153A] ${
                  isActive
                    ? 'text-[#8D153A] border-[#8D153A] font-semibold'
                    : 'border-transparent hover:text-[#8D153A] hover:border-[#8D153A]/40'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Primary CTA (+ mobile toggle) */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Select archive language"
            className="hidden sm:inline-flex items-center bg-[#F3EFE6] border border-[#E5DDD0] p-0.5 rounded-sm"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLanguageChange(opt.code)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8D153A] ${
                    active
                      ? 'bg-[#8D153A] text-[#FBF9F5] shadow-xs'
                      : 'text-[#4A443E] hover:text-[#181615]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('tribute')}
            className="hidden sm:inline-flex items-center justify-center px-4 lg:px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FBF9F5] bg-[#8D153A] hover:bg-[#690E2B] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8D153A]"
          >
            {t.nav.primaryCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#181615] hover:bg-[#F3EFE6] rounded-sm transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Responsive Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FBF9F5] border-t border-[#E5DDD0] px-4 py-4 space-y-3">
          <div
            role="group"
            aria-label="Select archive language"
            className="sm:hidden flex items-center bg-[#F3EFE6] border border-[#E5DDD0] p-0.5 rounded-sm"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => {
                    onLanguageChange(opt.code);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex-1 py-2 text-xs font-medium rounded-[2px] transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#8D153A] text-[#FBF9F5] shadow-xs'
                      : 'text-[#4A443E] hover:text-[#181615]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive =
                activeRoute === item.page ||
                (activeRoute === 'hero' && item.page === 'honor-roll');
              return (
                <a
                  key={item.page}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.page);
                  }}
                  className={`block py-2.5 px-3 text-sm font-medium rounded-sm ${
                    isActive
                      ? 'bg-[#8D153A]/10 text-[#8D153A] font-semibold'
                      : 'text-[#181615] hover:bg-[#F3EFE6]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('tribute')}
            className="w-full sm:hidden py-3 px-4 text-sm font-semibold text-[#FBF9F5] bg-[#8D153A] hover:bg-[#690E2B] rounded-sm cursor-pointer"
          >
            {t.nav.primaryCta}
          </button>
        </div>
      )}
    </div>
  );
};
