import React from 'react';
import type { Language, Medal } from '../types/memorial';
import type { UIStrings } from '../i18n/translations';
import { MedalVector } from './CeremonialVisuals';

interface MedalsSectionProps {
  medals: Medal[];
  language: Language;
  t: UIStrings;
}

export const MedalsSection: React.FC<MedalsSectionProps> = ({
  medals,
  language,
  t,
}) => {
  return (
    <section id="medals" className="py-16 lg:py-20 bg-[#FBF9F5] border-b border-[#E5DDD0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B47B12] mb-3">
            {t.medalsSection.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#181615] text-balance">
            {t.medalsSection.title}
          </h2>
          <p className="mt-3 text-base leading-[1.7] text-[#4A443E]">
            {t.medalsSection.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {medals.map((medal) => (
            <article
              key={medal.id}
              className="p-6 bg-white border border-[#E5DDD0] rounded-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EFEAE0]">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B47B12]">
                      {medal.tierLabel[language]}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-[#181615] leading-snug">
                      {medal.name[language]}
                    </h3>
                  </div>
                  <MedalVector medal={medal} />
                </div>

                <p className="mt-4 text-xs text-[#665F57]">
                  <span className="font-semibold text-[#181615]">
                    {t.medalsSection.meaningLabel}:{' '}
                  </span>
                  {medal.meaning[language]}
                </p>

                <p className="mt-3 text-sm leading-[1.68] text-[#4A443E]">
                  {medal.description[language]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
