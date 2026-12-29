import React from 'react';
import {
  ArrowUp,
  Github,
  Globe,
  ImagePlus,
  Instagram,
} from 'lucide-react';
import {
  DEVELOPER_LINKS,
  PolicyId,
  SITE_FULL_NAME,
  TranslationDict,
} from '../lib/i18n';
import { ASSET_IMAGES } from '../lib/presets';

interface ClosingSectionProps {
  tClosing: TranslationDict['closing'];
  tFooter: TranslationDict['footer'];
  onCreateClick: () => void;
  onOpenPolicy: (policyId: PolicyId) => void;
}

const POLICY_ORDER: PolicyId[] = [
  'privacy',
  'terms',
  'license',
  'contributing',
  'conduct',
];

export const ClosingSection: React.FC<ClosingSectionProps> = ({
  tClosing,
  tFooter,
  onCreateClick,
  onOpenPolicy,
}) => {
  return (
    <>
      <section className="relative py-20 sm:py-28 md:py-36 px-4 sm:px-6 md:px-10 bg-[#070811] overflow-hidden border-t border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 sm:space-y-6" data-reveal>
            <p className="text-xs text-[#98a0b8] tracking-wide">
              {tClosing.kicker}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#f2f4fa] leading-[1.08] headline-balance">
              {tClosing.line1}
              <br />
              <span className="italic text-[#a5dce2]">{tClosing.line2}</span>
            </h2>
            <p className="text-sm text-[#98a0b8] max-w-md leading-relaxed">
              {tClosing.body}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onCreateClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-medium rounded-lg bg-[#e6e9f2] text-[#06070d] hover:bg-[#9ee6ec] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ImagePlus className="w-4 h-4" strokeWidth={1.6} />
                {tClosing.cta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6" data-reveal>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0c0e18] shadow-[0_28px_80px_rgba(0,0,0,0.6)]">
              <img
                src={ASSET_IMAGES.aestheticAnime}
                alt="Quiet twilight train crossing bathed in lavender and pale cyan light"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover brightness-95 contrast-[0.96]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#06070d]/55 via-transparent to-[#6cc9d2]/12" />
              <div className="pointer-events-none absolute inset-0 crt-scanlines opacity-[0.14]" />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#05060b] border-t border-white/[0.07] pt-14 pb-10 px-4 sm:px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand & description */}
            <div className="sm:col-span-2 lg:col-span-4 space-y-4">
              <p
                dir="ltr"
                className="font-display text-2xl text-[#e6e9f2] leading-tight text-start"
              >
                {SITE_FULL_NAME}
              </p>
              <p className="text-xs text-[#8790aa] leading-relaxed max-w-sm">
                {tFooter.tagline}
              </p>
            </div>

            {/* Navigation links */}
            <div className="lg:col-span-2 space-y-3.5">
              <h3 className="text-xs font-medium text-[#e6e9f2]">
                {tFooter.navTitle}
              </h3>
              <ul className="space-y-2.5 text-xs text-[#8790aa]">
                <li>
                  <a href="#aesthetic" className="hover:text-[#e6e9f2] transition-colors">
                    {tFooter.links.aesthetic}
                  </a>
                </li>
                <li>
                  <a href="#editor" className="hover:text-[#e6e9f2] transition-colors">
                    {tFooter.links.editor}
                  </a>
                </li>
                <li>
                  <a href="#presets" className="hover:text-[#e6e9f2] transition-colors">
                    {tFooter.links.presets}
                  </a>
                </li>
                <li>
                  <a href="#feeling" className="hover:text-[#e6e9f2] transition-colors">
                    {tFooter.links.feeling}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onCreateClick}
                    className="hover:text-[#e6e9f2] transition-colors cursor-pointer"
                  >
                    {tFooter.links.upload}
                  </button>
                </li>
              </ul>
            </div>

            {/* Policies & Legal */}
            <div className="lg:col-span-3 space-y-3.5">
              <h3 className="text-xs font-medium text-[#e6e9f2]">
                {tFooter.policiesTitle}
              </h3>
              <ul className="space-y-2.5 text-xs text-[#8790aa]">
                {POLICY_ORDER.map((id) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => onOpenPolicy(id)}
                      className="hover:text-[#e6e9f2] transition-colors cursor-pointer text-start"
                    >
                      {tFooter.policyLabels[id]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Developer Social Links with Icons */}
            <div className="lg:col-span-3 space-y-3.5">
              <h3 className="text-xs font-medium text-[#e6e9f2]">
                {tFooter.socialTitle}
              </h3>
              <div className="space-y-2.5">
                <a
                  href={DEVELOPER_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-xs text-[#98a0b8] hover:text-[#e6e9f2] transition-colors group"
                >
                  <span className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:border-[#6cc9d2]/45 group-hover:text-[#6cc9d2] transition-colors shrink-0">
                    <Instagram className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium text-[#d6dce9] group-hover:text-[#e6e9f2]">
                      {tFooter.social.instagram}
                    </p>
                    <p className="text-[11px] text-[#666f8a] font-mono" dir="ltr">
                      @g6xs0r
                    </p>
                  </div>
                </a>

                <a
                  href={DEVELOPER_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-xs text-[#98a0b8] hover:text-[#e6e9f2] transition-colors group"
                >
                  <span className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:border-[#6cc9d2]/45 group-hover:text-[#6cc9d2] transition-colors shrink-0">
                    <Github className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium text-[#d6dce9] group-hover:text-[#e6e9f2]">
                      {tFooter.social.github}
                    </p>
                    <p className="text-[11px] text-[#666f8a] font-mono" dir="ltr">
                      github.com/wsl-iq
                    </p>
                  </div>
                </a>

                <a
                  href={DEVELOPER_LINKS.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-xs text-[#98a0b8] hover:text-[#e6e9f2] transition-colors group"
                >
                  <span className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:border-[#6cc9d2]/45 group-hover:text-[#6cc9d2] transition-colors shrink-0">
                    <Globe className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium text-[#d6dce9] group-hover:text-[#e6e9f2]">
                      {tFooter.social.portfolio}
                    </p>
                    <p className="text-[11px] text-[#666f8a] font-mono" dir="ltr">
                      wsl-iq.github.io
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Row */}
          <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6d7694]">
            <p className="text-center sm:text-start">{tFooter.copyright}</p>

            <div className="flex items-center gap-5">
              <span>{tFooter.developedBy}</span>
              <span aria-hidden="true">·</span>
              <a
                href="#top"
                className="inline-flex items-center gap-1 hover:text-[#e6e9f2] transition-colors whitespace-nowrap"
              >
                {tFooter.backToTop}
                <ArrowUp className="w-3 h-3" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
