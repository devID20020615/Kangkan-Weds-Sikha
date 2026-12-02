import React, { useEffect, useState } from 'react';
import { CONTENT, Lang, WEDDING_DATE_ISO, padTwoDigits } from '../data/content';
import { FulamJaapi, GamosaDiamondDivider, KopouPhulSprig } from './AssameseMotifs';

interface HeroSectionProps {
  lang: Lang;
  onSetLang: (lang: Lang) => void;
}

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
}

function getCountdown(): CountdownState {
  const target = new Date(WEDDING_DATE_ISO).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
  }
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
    finished: false,
  };
}

export function HeroSection({ lang, onSetLang }: HeroSectionProps) {
  const [countdown, setCountdown] = useState<CountdownState>(getCountdown);
  const [portraitError, setPortraitError] = useState(false);
  const t = CONTENT[lang];

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative pt-5 pb-16 sm:pt-8 sm:pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Quiet Editorial Utility Ribbon (Location Metadata + Bilingual Switcher) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 sm:mb-12 border-b border-[#AD7C28]/25">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#634B42]">
            <span>{t.locationShort}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#241410]">{t.weddingDatesShort}</span>
          </div>

          <div
            className="inline-flex items-center bg-[#F2E9D8] border border-[#AD7C28]/30 p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onSetLang('as')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'as'
                  ? 'bg-[#FFFDF8] text-[#9B1B26] shadow-xs'
                  : 'text-[#634B42] hover:text-[#241410]'
              }`}
            >
              অসমীয়া
            </button>
            <button
              type="button"
              onClick={() => onSetLang('en')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#FFFDF8] text-[#9B1B26] shadow-xs'
                  : 'text-[#634B42] hover:text-[#241410]'
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* Main 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Invocation, Names, Invitation Copy, Countdown, CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm sm:text-base font-medium text-[#9B1B26] tracking-wide mb-3">
                {t.invocation}
              </p>

              <p className="text-xs sm:text-sm font-medium text-[#AD7C28] tracking-[0.14em] mb-4">
                {t.hero.kicker}
              </p>

              <h1 className="font-display text-5xl sm:text-6xl xl:text-[4.25rem] font-semibold text-[#241410] leading-[1.12] tracking-tight">
                {t.groomName}{' '}
                <span className="font-normal italic text-[#9B1B26] mx-1">{t.ampersand}</span>{' '}
                {t.brideName}
              </h1>

              <div className="my-6 max-w-xs">
                <GamosaDiamondDivider className="w-full" />
              </div>

              <p className="text-base sm:text-lg text-[#4B362E] max-w-xl leading-relaxed mb-8">
                {t.hero.lead}
              </p>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <a
                  href="#events"
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-[#9B1B26] text-[#FFFDF8] text-sm font-medium hover:bg-[#7F141E] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {t.hero.ctaSecondary}
                </a>
                <a
                  href="#venue"
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-[#FFFDF8] text-[#241410] border border-[#AD7C28]/45 text-sm font-medium hover:border-[#9B1B26] hover:text-[#9B1B26] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {t.nav.venue}
                </a>
              </div>
            </div>

            {/* Live Tabular Countdown Panel */}
            <div className="bg-[#FFFDF8] border border-[#AD7C28]/30 px-6 py-5 sm:px-7 sm:py-6">
              <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-[#AD7C28]/20">
                <p className="text-xs sm:text-sm font-medium text-[#634B42]">
                  {countdown.finished ? t.hero.countdownCelebrated : t.hero.countdownLabel}
                </p>
                <span className="text-xs font-medium text-[#9B1B26] whitespace-nowrap">
                  {t.weddingDatesShort}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-3 sm:gap-6 text-center">
                {[
                  { value: padTwoDigits(countdown.days, lang), label: t.hero.days },
                  { value: padTwoDigits(countdown.hours, lang), label: t.hero.hours },
                  { value: padTwoDigits(countdown.minutes, lang), label: t.hero.minutes },
                  { value: padTwoDigits(countdown.seconds, lang), label: t.hero.seconds },
                ].map((unit) => (
                  <div key={unit.label} className="flex flex-col items-center">
                    <span className="font-display tabular-digits text-3xl sm:text-4xl font-semibold text-[#241410] leading-none">
                      {unit.value}
                    </span>
                    <span className="mt-2 text-xs text-[#634B42]">{unit.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Heirloom Framed Couple Pavilion Portrait */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="relative flex-1 flex flex-col bg-[#FFFDF8] border border-[#AD7C28]/40 p-3.5 sm:p-4">
              {/* Ornamental Kopou Phul Corner Sprigs */}
              <KopouPhulSprig className="pointer-events-none absolute -top-2 -left-2 w-14 h-14 opacity-75" />
              <KopouPhulSprig className="pointer-events-none absolute -bottom-2 -right-2 w-14 h-14 rotate-180 opacity-75" />

              <div className="relative flex-1 bg-[#F8F2E4] border border-[#AD7C28]/25 overflow-hidden flex items-center justify-center min-h-[380px]">
                {!portraitError ? (
                  <img
                    src="/assets/couple-portrait.jpg"
                    alt="Kangkan and Sikha dressed in traditional Assamese wedding attire under a flower-draped pavilion"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-10 text-center">
                    <FulamJaapi className="w-28 h-20 mb-4" />
                    <p className="font-display text-2xl text-[#241410] font-semibold">
                      {t.brandWordmark}
                    </p>
                    <p className="text-xs text-[#634B42] mt-2">{t.weddingDatesShort}</p>
                  </div>
                )}
              </div>

              <figcaption className="pt-3.5 px-1 flex items-center justify-between gap-3 text-xs text-[#634B42]">
                <span className="font-display italic text-sm text-[#4B362E]">
                  {t.hero.portraitCaption}
                </span>
                <span className="text-[#AD7C28] shrink-0" aria-hidden="true">
                  ✦
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
