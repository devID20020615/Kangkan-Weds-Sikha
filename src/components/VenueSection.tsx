import React, { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { CONTENT, EXTERNAL_LINKS, Lang } from '../data/content';
import { AssameseXorai, GamosaDiamondDivider, KopouPhulSprig } from './AssameseMotifs';

interface VenueSectionProps {
  lang: Lang;
  onNotify: (message: string) => void;
}

const EXACT_MAP_EMBED_URL =
  'https://maps.google.com/maps?q=26.0628062,90.7867187&z=16&output=embed';

export function VenueSection({ lang, onNotify }: VenueSectionProps) {
  const [copied, setCopied] = useState(false);
  const t = CONTENT[lang];

  const handleCopyAddress = async () => {
    const address = t.venue.addressFullCopy;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(address);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = address;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      onNotify(t.venue.copiedAddress);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      onNotify(address);
    }
  };

  return (
    <section id="venue" className="py-20 sm:py-28 bg-[#F2E9D8]/55 border-y border-[#AD7C28]/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Residence Address & Direct Map Actions */}
          <div className="lg:col-span-5 relative bg-[#FFFDF8] border border-[#AD7C28]/40 p-7 sm:p-10 flex flex-col justify-between">
            <KopouPhulSprig className="pointer-events-none absolute -top-2 -left-2 w-12 h-12 opacity-70" />
            <div
              className="pointer-events-none absolute inset-2.5 border border-[#AD7C28]/20"
              aria-hidden="true"
            />

            <div className="relative">
              <AssameseXorai className="w-11 h-13 mb-4" />

              <p className="text-xs sm:text-sm font-medium text-[#9B1B26] tracking-[0.14em] mb-2">
                {t.venue.addressHeading}
              </p>

              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241410] mb-4">
                {t.venue.title}
              </h2>

              <GamosaDiamondDivider className="w-36 my-5 mx-0" />

              <div className="flex items-start gap-3 text-base sm:text-lg text-[#241410] leading-relaxed">
                <MapPin className="w-5 h-5 text-[#9B1B26] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-medium">{t.venue.addressLine1}</p>
                  <p className="text-[#4B362E]">{t.venue.addressLine2}</p>
                </div>
              </div>
            </div>

            <div className="relative mt-8 pt-6 border-t border-[#AD7C28]/20 flex flex-wrap items-center gap-3">
              <a
                href={EXTERNAL_LINKS.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#9B1B26] text-[#FFFDF8] text-sm font-medium hover:bg-[#7F141E] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>{t.venue.openMaps}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#FAF5EA] text-[#241410] border border-[#AD7C28]/45 text-sm font-medium hover:border-[#9B1B26] hover:text-[#9B1B26] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[#9B1B26] shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>{copied ? t.venue.copiedAddress : t.venue.copyAddress}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Exact Pinned Google Map (26.0628062, 90.7867187) */}
          <div className="lg:col-span-7 bg-[#FFFDF8] border border-[#AD7C28]/40 p-3.5 sm:p-4 flex flex-col">
            <div className="flex-1 min-h-[340px] lg:min-h-[400px] bg-[#F2E9D8] border border-[#AD7C28]/25 overflow-hidden">
              <iframe
                title={t.venue.title}
                src={EXACT_MAP_EMBED_URL}
                className="w-full h-full min-h-[340px] lg:min-h-[400px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="pt-3 px-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#634B42]">
              <span>{t.venue.addressLine1}</span>
              <a
                href={EXTERNAL_LINKS.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9B1B26] font-medium hover:underline whitespace-nowrap shrink-0"
              >
                {t.venue.openMaps}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
