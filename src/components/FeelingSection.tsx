import React from 'react';
import { TranslationDict } from '../lib/i18n';
import { ASSET_IMAGES } from '../lib/presets';

interface FeelingSectionProps {
  t: TranslationDict['feeling'];
}

export const FeelingSection: React.FC<FeelingSectionProps> = ({ t }) => {
  return (
    <section
      id="feeling"
      className="relative py-24 sm:py-28 md:py-40 overflow-hidden bg-[#06070d] border-t border-white/[0.06]"
    >
      {/* Parallax atmospheric background */}
      <div
        data-feeling-parallax
        className="absolute inset-0 scale-110 will-change-transform opacity-35"
      >
        <img
          src={ASSET_IMAGES.aestheticClub}
          alt="Empty late-night venue illuminated by soft violet mist"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover blur-[2px]"
        />
      </div>

      {/* Measured dark scrim & soft atmospheric glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06070d] via-[#06070d]/72 to-[#06070d]" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(155, 137, 230, 0.14), transparent 58%)',
        }}
      />
      <div className="pointer-events-none absolute inset-0 crt-scanlines opacity-[0.16]" />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 text-center space-y-14 sm:space-y-20 md:space-y-24">
        <p data-reveal className="text-xs text-[#98a0b8] tracking-wide">
          {t.kicker}
        </p>

        {t.phrases.map((phrase, i) => (
          <div
            key={phrase.text}
            data-feeling-phrase
            className="space-y-3 sm:space-y-4 max-w-3xl mx-auto"
          >
            <h2
              className={`font-display leading-[1.15] headline-balance ${
                i === 1
                  ? 'italic text-3xl sm:text-4xl md:text-6xl text-[#d7d0f5]'
                  : 'text-3xl sm:text-4xl md:text-6xl text-[#eef0f7]'
              }`}
            >
              {phrase.text}
            </h2>
            <p className="text-sm text-[#98a0b8] max-w-md mx-auto leading-relaxed">
              {phrase.sub}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
