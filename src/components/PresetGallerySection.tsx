import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TranslationDict } from '../lib/i18n';
import { PRESETS } from '../lib/presets';
import { PresetDefinition } from '../lib/types';
import { PresetThumb } from './PresetThumb';

interface PresetGallerySectionProps {
  t: TranslationDict['presetsSection'];
  sourceImage: HTMLImageElement | null;
  activePresetId: string;
  onApplyPreset: (preset: PresetDefinition) => void;
}

export const PresetGallerySection: React.FC<PresetGallerySectionProps> = ({
  t,
  sourceImage,
  activePresetId,
  onApplyPreset,
}) => {
  return (
    <section
      id="presets"
      className="relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 md:px-10 bg-[#080a13] border-t border-white/[0.06]"
    >
      <div className="max-w-[1400px] mx-auto">
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14"
          data-reveal
        >
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs text-[#98a0b8] tracking-wide">{t.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#e6e9f2] leading-[1.1] headline-balance">
              {t.heading}
            </h2>
          </div>
          <p className="text-sm text-[#98a0b8] max-w-sm leading-relaxed">
            {t.subheading}
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 md:gap-7">
          {PRESETS.map((preset, idx) => {
            const isActive = activePresetId === preset.id;
            const copy = t.items[preset.id] ?? {
              name: preset.name,
              subtitle: preset.subtitle,
              description: preset.description,
              moodTags: preset.moodTags,
            };
            const spanClass =
              idx === 0 || idx === 1
                ? 'lg:col-span-6'
                : idx === 2 || idx === 3 || idx === 4
                ? 'lg:col-span-4'
                : 'lg:col-span-6';

            return (
              <button
                key={preset.id}
                type="button"
                data-preset-card
                onClick={() => onApplyPreset(preset)}
                className={`group text-start rounded-2xl overflow-hidden bg-[#0c0e18] border transition-all duration-300 cursor-pointer flex flex-col ${spanClass} ${
                  isActive
                    ? 'border-[#6cc9d2]/55 shadow-[0_18px_50px_rgba(108,201,210,0.08)]'
                    : 'border-white/[0.07] hover:border-white/20'
                }`}
              >
                <div className="relative overflow-hidden">
                  <PresetThumb
                    preset={preset}
                    sourceImage={sourceImage}
                    maxDim={idx < 2 || idx >= 5 ? 560 : 420}
                    className={`w-full ${
                      idx < 2 || idx >= 5 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0e18]/75 via-transparent to-transparent opacity-70 group-hover:opacity-45 transition-opacity" />
                </div>

                <div className="p-5 md:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl sm:text-2xl text-[#e6e9f2] group-hover:text-[#9ee6ec] transition-colors">
                        {preset.index}. {copy.name}
                      </h3>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#666f8a] group-hover:text-[#6cc9d2] group-hover:-translate-y-0.5 transition-all shrink-0 mt-1.5"
                        strokeWidth={1.5}
                      />
                    </div>
                    <p className="text-xs text-[#98a0b8] leading-relaxed">
                      {copy.description}
                    </p>
                  </div>

                  {/* Clean unboxed metadata separated by typographic dot */}
                  <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-[11px] text-[#6d7694] pt-2 border-t border-white/[0.06]">
                    {copy.moodTags.map((tag, tIdx) => (
                      <React.Fragment key={tag}>
                        {tIdx > 0 && <span aria-hidden="true">·</span>}
                        <span>{tag}</span>
                      </React.Fragment>
                    ))}
                    {isActive && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#6cc9d2]">{t.selected}</span>
                      </>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
