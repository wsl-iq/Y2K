import React from 'react';
import { ArrowDown, ImagePlus, Music2, Volume2 } from 'lucide-react';
import { TranslationDict } from '../lib/i18n';
import { ASSET_IMAGES } from '../lib/presets';

interface HeroSectionProps {
  t: TranslationDict['hero'];
  isMusicOpen: boolean;
  isAudioPlaying: boolean;
  onToggleMusic: () => void;
  onStartEditing: () => void;
  onUploadClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  t,
  isMusicOpen,
  isAudioPlaying,
  onToggleMusic,
  onStartEditing,
  onUploadClick,
}) => {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#06070d]"
    >
      {/* Background cinematic photograph with subtle scroll parallax target */}
      <div
        data-hero-parallax
        className="absolute inset-0 scale-105 will-change-transform"
        style={{
          backgroundImage:
            'radial-gradient(circle at 30% 35%, rgba(72, 61, 139, 0.25), transparent 55%), radial-gradient(circle at 75% 65%, rgba(44, 125, 138, 0.2), transparent 55%)',
        }}
      >
        <img
          src={ASSET_IMAGES.heroNightCity}
          alt="Rain-slicked midnight city street reflecting soft cyan and violet lights"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-72 brightness-90 contrast-105"
        />
      </div>

      {/* Selective soft atmospheric glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 24% 72%, rgba(108, 201, 210, 0.14), transparent 48%), radial-gradient(ellipse at 76% 32%, rgba(155, 137, 230, 0.16), transparent 52%)',
        }}
      />

      {/* Measured contrast scrim for WCAG legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06070d]/68 via-[#06070d]/44 to-[#06070d]" />

      {/* Subtle CRT Scanlines & Floating Film Grain */}
      <div className="pointer-events-none absolute inset-0 crt-scanlines opacity-[0.22]" />
      <div className="pointer-events-none absolute -inset-4 film-grain-overlay animate-grain opacity-[0.075] mix-blend-screen" />

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 text-center pt-16 pb-20">
        <p
          data-hero-reveal
          className="text-xs sm:text-[13px] tracking-[0.16em] text-[#b8c0d9]/90 mb-5 sm:mb-6"
        >
          {t.eyebrow}
        </p>

        <h1
          data-hero-reveal
          dir="ltr"
          className="font-display font-normal text-[#f2f4fa] leading-[1.02] tracking-[-0.01em] headline-balance"
          style={{ fontSize: 'clamp(2.25rem, 6.2vw, 5.4rem)' }}
        >
          {t.title}
        </h1>

        <p
          data-hero-reveal
          className="font-display italic text-xl sm:text-2xl md:text-3xl text-[#cbd2e6]/92 mt-4 sm:mt-5 headline-balance"
        >
          {t.subtitle}
        </p>

        <p
          data-hero-reveal
          className="text-sm md:text-[15px] text-[#98a0b8] max-w-xl mx-auto mt-5 sm:mt-6 leading-relaxed"
        >
          {t.description}
        </p>

        <div
          data-hero-reveal
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 mt-8 sm:mt-9 max-w-xs sm:max-w-none mx-auto"
        >
          <button
            type="button"
            onClick={onUploadClick}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 text-xs font-medium rounded-lg bg-[#e6e9f2] text-[#06070d] hover:bg-[#9ee6ec] transition-colors cursor-pointer whitespace-nowrap sm:min-w-[180px]"
          >
            <ImagePlus className="w-4 h-4" strokeWidth={1.6} />
            {t.uploadBtn}
          </button>
          <button
            type="button"
            onClick={onStartEditing}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 text-xs font-medium rounded-lg bg-white/[0.06] text-[#e6e9f2] border border-white/18 hover:border-[#6cc9d2]/55 hover:bg-white/[0.09] backdrop-blur-sm transition-colors cursor-pointer whitespace-nowrap sm:min-w-[180px]"
          >
            {t.openLabBtn}
          </button>
        </div>
      </div>

      {/* Bottom ambient controls & minimal scroll cue */}
      <div className="absolute bottom-5 sm:bottom-7 left-0 right-0 z-10 px-4 sm:px-6 md:px-10 max-w-[1400px] mx-auto flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onToggleMusic}
          className="inline-flex items-center gap-2 text-xs text-[#98a0b8] hover:text-[#e6e9f2] transition-colors cursor-pointer py-1.5"
        >
          {isAudioPlaying || isMusicOpen ? (
            <Volume2 className="w-4 h-4 text-[#6cc9d2]" strokeWidth={1.5} />
          ) : (
            <Music2 className="w-4 h-4" strokeWidth={1.5} />
          )}
          <span className="whitespace-nowrap">
            {isMusicOpen ? t.musicOpenBtn : t.musicBtn}
          </span>
        </button>

        <a
          href="#aesthetic"
          aria-label={t.scroll}
          className="flex flex-col items-center gap-1.5 text-[#98a0b8] hover:text-[#e6e9f2] transition-colors animate-gentle-float"
        >
          <span className="text-[11px] tracking-widest whitespace-nowrap">{t.scroll}</span>
          <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.5} />
        </a>

        <span className="text-xs font-mono text-[#666f8a] hidden sm:inline tabular-nums whitespace-nowrap">
          {t.localProcessing}
        </span>
      </div>
    </section>
  );
};
