import React from 'react';
import { TranslationDict } from '../lib/i18n';
import { ASSET_IMAGES } from '../lib/presets';

const FRAME_MEDIA = [
  {
    src: ASSET_IMAGES.aestheticDrive,
    filterClass: 'brightness-95 contrast-105 saturate-[0.82]',
  },
  {
    src: ASSET_IMAGES.aestheticAnime,
    filterClass: 'brightness-100 contrast-[0.94] saturate-[0.88]',
  },
  {
    src: ASSET_IMAGES.aestheticClub,
    filterClass: 'brightness-95 contrast-110 saturate-[0.85]',
  },
  {
    src: ASSET_IMAGES.aestheticVending,
    filterClass: 'brightness-95 contrast-105 saturate-[0.78]',
  },
  {
    src: ASSET_IMAGES.editorSample,
    filterClass: 'brightness-95 contrast-100 saturate-[0.8]',
  },
];

interface AestheticSectionProps {
  t: TranslationDict['aesthetic'];
}

export const AestheticSection: React.FC<AestheticSectionProps> = ({ t }) => {
  return (
    <section
      id="aesthetic"
      className="relative py-20 sm:py-24 md:py-32 bg-[#070811] overflow-hidden border-t border-white/[0.06]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 mb-12 md:mb-16">
        <p data-reveal className="text-xs text-[#98a0b8] tracking-wide mb-4">
          {t.kicker}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end">
          <div className="lg:col-span-7 space-y-2" data-reveal>
            <h2 className="font-display text-3xl sm:text-4xl md:text-6xl text-[#e6e9f2] leading-[1.1] headline-balance">
              {t.heading1}
            </h2>
            <p className="font-display italic text-2xl sm:text-3xl md:text-5xl text-[#9b89e6]/90 leading-[1.15] headline-balance">
              {t.heading2}
            </p>
          </div>

          <div className="lg:col-span-5" data-reveal>
            <p className="text-sm text-[#98a0b8] leading-relaxed max-w-md">
              {t.body}
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll-Linked Gallery Track (RTL-safe horizontal container) */}
      <div className="relative overflow-hidden" dir="ltr">
        <div
          data-horizontal-track
          className="flex gap-4 sm:gap-5 md:gap-7 px-4 sm:px-6 md:px-10 pb-2 overflow-x-auto lg:overflow-visible studio-scroll will-change-transform snap-x snap-mandatory lg:snap-none"
        >
          {FRAME_MEDIA.map((media, i) => {
            const copy = t.frames[i];
            return (
              <figure
                key={media.src}
                className="group shrink-0 w-[82vw] max-w-[320px] sm:w-[360px] sm:max-w-none lg:w-[440px] snap-start"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/[0.08] bg-[#0c0e18]">
                  <img
                    src={media.src}
                    alt={copy.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${media.filterClass}`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070d]/55 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute inset-0 crt-scanlines opacity-[0.14]" />
                </div>
                <figcaption className="mt-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                  <span className="font-display text-lg sm:text-xl text-[#e6e9f2]">
                    0{i + 1}. {copy.title}
                  </span>
                  <span className="text-[11px] text-[#7e87a3] truncate">
                    {copy.note}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
};
