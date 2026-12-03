import React, { useState } from 'react';
import type { Language, TributeNote } from '../types/memorial';
import type { UIStrings } from '../i18n/translations';

interface TributeWallSectionProps {
  language: Language;
  t: UIStrings;
  tributes: TributeNote[];
  onAddTribute: (author: string, city: string, message: string) => void;
}

export const TributeWallSection: React.FC<TributeWallSectionProps> = ({
  t,
  tributes,
  onAddTribute,
}) => {
  const [author, setAuthor] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !message.trim()) return;
    onAddTribute(author.trim(), city.trim() || 'Sri Lanka', message.trim());
    setAuthor('');
    setCity('');
    setMessage('');
  };

  return (
    <section id="tribute" className="py-16 lg:py-24 bg-[#181615] text-[#FBF9F5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Tribute Heading & Form */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#E5A928] mb-3">
                {t.tributeSection.kicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FBF9F5] text-balance">
                {t.tributeSection.title}
              </h2>
              <p className="mt-3 text-base leading-[1.7] text-[#D4CBB8]">
                {t.tributeSection.subtitle}
              </p>
            </div>

            {/* Inscribe a Tribute Form */}
            <form
              onSubmit={handleSubmit}
              className="p-6 bg-[#221F1D] border border-white/12 rounded-sm space-y-4"
            >
              <h3 className="font-serif text-xl font-semibold text-[#FBF9F5]">
                {t.tributeSection.formTitle}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="tribute-name"
                    className="block text-xs text-[#D4CBB8] mb-1.5"
                  >
                    {t.tributeSection.nameLabel}
                  </label>
                  <input
                    id="tribute-name"
                    type="text"
                    required
                    maxLength={60}
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder={t.tributeSection.namePlaceholder}
                    className="w-full h-11 px-3.5 text-sm bg-[#181615] border border-white/15 rounded-sm text-[#FBF9F5] placeholder:text-[#78716C] focus:outline-none focus:border-[#C69839]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="tribute-city"
                    className="block text-xs text-[#D4CBB8] mb-1.5"
                  >
                    {t.tributeSection.cityLabel}
                  </label>
                  <input
                    id="tribute-city"
                    type="text"
                    maxLength={50}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={t.tributeSection.cityPlaceholder}
                    className="w-full h-11 px-3.5 text-sm bg-[#181615] border border-white/15 rounded-sm text-[#FBF9F5] placeholder:text-[#78716C] focus:outline-none focus:border-[#C69839]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="tribute-message"
                  className="block text-xs text-[#D4CBB8] mb-1.5"
                >
                  {t.tributeSection.messageLabel}
                </label>
                <textarea
                  id="tribute-message"
                  required
                  rows={3}
                  maxLength={320}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.tributeSection.messagePlaceholder}
                  className="w-full p-3.5 text-sm bg-[#181615] border border-white/15 rounded-sm text-[#FBF9F5] placeholder:text-[#78716C] focus:outline-none focus:border-[#C69839]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 text-xs sm:text-sm font-semibold text-[#181615] bg-[#C69839] hover:bg-[#D9AC4F] rounded-sm transition-colors cursor-pointer min-h-[44px]"
              >
                {t.tributeSection.submitButton}
              </button>
            </form>
          </div>

          {/* Right Column: Community Remembrance Wall */}
          <div className="lg:col-span-7">
            <h3 className="font-serif text-2xl font-semibold text-[#FBF9F5] pb-4 border-b border-white/15">
              {t.tributeSection.recentTributesTitle}
            </h3>

            <div className="mt-6 space-y-4">
              {tributes.map((note) => (
                <article
                  key={note.id}
                  className="p-5 sm:p-6 bg-[#221F1D] border border-white/10 rounded-sm"
                >
                  <p className="text-[15px] leading-[1.75] text-[#FBF9F5]/95">
                    {note.message}
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#B8AFA3]">
                    <span>
                      <strong className="font-medium text-[#FBF9F5]">{note.author}</strong>
                      {' · '}
                      {note.city}
                    </span>
                    <span className="font-mono tabular-nums text-[#8F877D]">
                      {note.timestamp}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
