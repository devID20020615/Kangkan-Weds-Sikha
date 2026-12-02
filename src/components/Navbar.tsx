import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTENT, EXTERNAL_LINKS, Lang } from '../data/content';

interface NavbarProps {
  lang: Lang;
}

export function Navbar({ lang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = CONTENT[lang];

  const links = [
    { href: '#top', label: lang === 'as' ? 'আমন্ত্ৰণ' : 'Invitation' },
    { href: '#story', label: t.nav.story },
    { href: '#events', label: t.nav.events },
    { href: '#venue', label: t.nav.venue },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF5EA]/95 backdrop-blur-sm border-b border-[#AD7C28]/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl font-semibold text-[#241410] hover:text-[#9B1B26] transition-colors whitespace-nowrap shrink-0"
        >
          {t.brandWordmark}
        </a>

        {/* Zone 2: Clean Single-Line Text Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#634B42]"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 border-b border-transparent hover:border-[#9B1B26] hover:text-[#241410] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={EXTERNAL_LINKS.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 bg-[#9B1B26] text-[#FFFDF8] text-sm font-medium hover:bg-[#7F141E] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            {t.venue.openMaps}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#241410] hover:text-[#9B1B26] transition-colors cursor-pointer"
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FFFDF8] border-b border-[#AD7C28]/30 px-5 py-4">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 px-2 text-base font-medium text-[#241410] border-b border-[#AD7C28]/15 hover:text-[#9B1B26] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={EXTERNAL_LINKS.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center px-5 py-3 bg-[#9B1B26] text-[#FFFDF8] text-sm font-medium hover:bg-[#7F141E] transition-colors whitespace-nowrap"
            >
              {t.venue.openMaps}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
