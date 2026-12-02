import React, { useEffect, useRef, useState } from 'react';
import { CONTENT, Lang } from '../data/content';
import { GachButaEmblem, GamosaDiamondDivider } from './AssameseMotifs';

interface StoryAndHeritageProps {
  lang: Lang;
}

export function StoryAndHeritage({ lang }: StoryAndHeritageProps) {
  const [animateEmblem, setAnimateEmblem] = useState(false);
  const emblemRef = useRef<HTMLDivElement | null>(null);
  const t = CONTENT[lang];

  useEffect(() => {
    const node = emblemRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setAnimateEmblem(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setAnimateEmblem(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="story" className="py-20 sm:py-28 bg-[#F2E9D8]/55 border-y border-[#AD7C28]/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Poetic Couple Story & Gach-Buta Centerpiece */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div
            ref={emblemRef}
            className="lg:col-span-5 flex flex-col items-center justify-center bg-[#FFFDF8] border border-[#AD7C28]/35 p-8 sm:p-10 text-center"
          >
            <GachButaEmblem className="w-56 sm:w-64 h-44" animate={animateEmblem} />
            <GamosaDiamondDivider className="w-40 my-4" />
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#241410]">
              {t.story.headlineOne}
            </p>
            <p className="mt-2 text-xs text-[#634B42] tracking-wide">
              {t.brandWordmark} · {t.weddingDatesShort}
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-medium text-[#9B1B26] tracking-[0.14em] mb-3">
              {t.story.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#241410] leading-tight mb-6">
              {t.story.headlineTwo}
            </h2>

            <div className="space-y-5 text-base text-[#3D2A23] max-w-2xl leading-relaxed">
              <p
                className={
                  lang === 'en'
                    ? 'first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:text-[#9B1B26] first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                    : ''
                }
              >
                {t.story.bodyLead}
              </p>
              <p>{t.story.bodySecond}</p>
            </div>

            {/* Editorial Pull Quote (Hairline Top/Bottom) */}
            <blockquote className="mt-8 py-5 border-y border-[#AD7C28]/35 font-display italic text-xl sm:text-2xl text-[#241410] leading-snug max-w-2xl">
              {t.story.pullQuote}
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
