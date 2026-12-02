import React from 'react';
import { CONTENT, Lang } from '../data/content';
import { FulamJaapi, GamosaDiamondDivider } from './AssameseMotifs';

interface FooterProps {
  lang: Lang;
  onReplayCurtain: () => void;
}

export function Footer({ lang, onReplayCurtain }: FooterProps) {
  const t = CONTENT[lang];

  return (
    <footer className="bg-[#F2E9D8]/75">
      <div className="gamosa-border-h w-full" aria-hidden="true" />

      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-16 sm:py-20 text-center flex flex-col items-center">
        <FulamJaapi className="w-24 h-16 mb-5" />

        <p className="font-display italic text-xl sm:text-2xl text-[#634B42] mb-2">
          {t.footer.warmRegards}
        </p>

        <p className="font-display text-4xl sm:text-5xl font-semibold text-[#241410] mb-3">
          {t.footer.hostName}
        </p>

        <p className="text-sm text-[#634B42] mb-6">{t.footer.familyLine}</p>

        <GamosaDiamondDivider className="w-44 mb-6" />

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#634B42]">
          <span>{t.footer.metaLine}</span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={onReplayCurtain}
            className="text-[#9B1B26] hover:underline cursor-pointer"
          >
            {t.footer.replayCurtain}
          </button>
        </div>

        <p className="mt-8 pt-6 w-full max-w-md border-t border-[#AD7C28]/20 text-xs text-[#634B42] font-sans-ui">
          {t.footer.creditLabel}{' '}
          <span className="font-medium text-[#241410]">{t.footer.creditName}</span>
        </p>
      </div>
    </footer>
  );
}
