import React from 'react';
import { CONTENT, Lang } from '../data/content';
import { FulamJaapi, GamosaDiamondDivider } from './AssameseMotifs';

interface CeremonialRevealProps {
  lang: Lang;
  onToggleLang: () => void;
  isOpen: boolean;
  onEnter: () => void;
}

export function CeremonialReveal({
  lang,
  onToggleLang,
  isOpen,
  onEnter,
}: CeremonialRevealProps) {
  const t = CONTENT[lang];

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-700 ease-out ${
        isOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-hidden={isOpen}
    >
      {/* Left Woven Silk Panel */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-[#FAF5EA] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] border-r border-[#AD7C28]/40 ${
          isOpen ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        <div className="gamosa-selvedge-v absolute inset-y-0 left-0 w-[18px] border-r border-[#AD7C28]/50" />
        <div className="gamosa-selvedge-v absolute inset-y-0 right-0 w-[14px] border-l border-[#AD7C28]/50 opacity-85" />
      </div>

      {/* Right Woven Silk Panel */}
      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-[#FAF5EA] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] border-l border-[#AD7C28]/40 ${
          isOpen ? 'translate-x-full' : 'translate-x-0'
        }`}
      >
        <div className="gamosa-selvedge-v absolute inset-y-0 left-0 w-[14px] border-r border-[#AD7C28]/50 opacity-85" />
        <div className="gamosa-selvedge-v absolute inset-y-0 right-0 w-[18px] border-l border-[#AD7C28]/50" />
      </div>

      {/* Horizontal Top & Bottom Gamosa Bands */}
      <div
        className={`gamosa-border-h absolute top-0 inset-x-0 transition-transform duration-700 ${
          isOpen ? '-translate-y-full' : 'translate-y-0'
        }`}
      />
      <div
        className={`gamosa-border-h absolute bottom-0 inset-x-0 transition-transform duration-700 ${
          isOpen ? 'translate-y-full' : 'translate-y-0'
        }`}
      />

      {/* Top-right Language Switcher on Curtain */}
      <div className="absolute top-10 right-8 z-20">
        <button
          type="button"
          onClick={onToggleLang}
          className="px-3.5 py-2 text-xs font-medium tracking-wide text-[#241410] bg-[#FFFDF8] border border-[#AD7C28]/45 hover:border-[#9B1B26] hover:text-[#9B1B26] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {t.utility.switchToOther}
        </button>
      </div>

      {/* Central Ceremonial Seal Card */}
      <div
        className={`relative z-10 w-full max-w-md mx-6 bg-[#FFFDF8]/96 border border-[#AD7C28]/45 px-7 py-9 sm:px-10 sm:py-11 text-center shadow-[0_24px_60px_rgba(36,20,16,0.08)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {/* Fine inner antique gold frame */}
        <div
          className="pointer-events-none absolute inset-2.5 border border-[#AD7C28]/25"
          aria-hidden="true"
        />

        <div className="relative flex flex-col items-center">
          <FulamJaapi className="w-28 h-20 mb-3" />

          <p className="text-sm font-medium text-[#9B1B26] tracking-wide mb-2">
            {t.invocation}
          </p>

          <p className="text-xs text-[#634B42] mb-4">{t.curtain.eyebrow}</p>

          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241410] leading-tight">
            {t.groomName}{' '}
            <span className="text-[#9B1B26] font-normal italic">{t.ampersand}</span>{' '}
            {t.brideName}
          </h1>

          <GamosaDiamondDivider className="w-44 my-5" />

          <p className="text-sm text-[#634B42] mb-7">{t.curtain.subtitle}</p>

          <button
            type="button"
            onClick={onEnter}
            className="w-full sm:w-auto min-w-[210px] px-8 py-3.5 bg-[#9B1B26] text-[#FFFDF8] text-sm font-medium tracking-wide hover:bg-[#7F141E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.curtain.openMain}
          </button>
        </div>
      </div>
    </div>
  );
}
