import React, { useEffect, useState } from 'react';
import { Languages, Menu, X } from 'lucide-react';
import { Language, TranslationDict } from '../lib/i18n';

interface NavbarProps {
  lang: Language;
  t: TranslationDict;
  onToggleLang: () => void;
  onUploadClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  t,
  onToggleLang,
  onUploadClick,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#aesthetic', label: t.nav.aesthetic },
    { href: '#editor', label: t.nav.editor },
    { href: '#presets', label: t.nav.presets },
    { href: '#feeling', label: t.nav.feeling },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#06070d]/88 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-gradient-to-b from-[#06070d]/78 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 md:px-10 h-16">
        {/* Zone 1: Single-line full site wordmark */}
        <a
          href="#top"
          dir="ltr"
          className="font-display text-base sm:text-lg lg:text-xl tracking-wide text-[#e6e9f2] whitespace-nowrap truncate max-w-[185px] sm:max-w-[290px] lg:max-w-none shrink hover:text-[#a2e4ea] transition-colors"
        >
          {t.brand}
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-7 text-xs tracking-wide text-[#b8c0d9] shrink-0">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#e6e9f2] transition-colors whitespace-nowrap shrink-0 py-1 relative after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1px] after:bg-[#6cc9d2] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language toggle + primary Upload Photo CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={t.langToggleAria}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs font-medium rounded-lg text-[#d6dce9] border border-white/15 bg-white/[0.04] hover:border-[#6cc9d2]/55 hover:text-[#a2e4ea] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>{t.langToggleLabel}</span>
          </button>

          <button
            type="button"
            onClick={onUploadClick}
            className="hidden sm:inline-flex items-center justify-center px-3.5 lg:px-4 py-2 text-xs font-medium rounded-lg bg-[#e6e9f2] text-[#06070d] hover:bg-[#9ee6ec] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.upload}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="md:hidden w-9 h-9 flex items-center justify-center text-[#e6e9f2] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div
          className="md:hidden bg-[#06070d]/96 backdrop-blur-md border-b border-white/[0.08] px-5 py-5 space-y-4"
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm text-[#c5cbe0] hover:text-[#e6e9f2] py-2 border-b border-white/[0.05] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onUploadClick();
            }}
            className="w-full py-3 text-xs font-medium rounded-lg bg-[#e6e9f2] text-[#06070d] hover:bg-[#9ee6ec] transition-colors cursor-pointer"
          >
            {t.nav.upload}
          </button>
        </div>
      )}
    </header>
  );
};
