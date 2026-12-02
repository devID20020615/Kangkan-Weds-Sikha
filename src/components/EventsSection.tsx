import React from 'react';
import { CalendarPlus, MapPin } from 'lucide-react';
import { CONTENT, Lang } from '../data/content';
import { GamosaDiamondDivider } from './AssameseMotifs';

interface EventsSectionProps {
  lang: Lang;
}

export function EventsSection({ lang }: EventsSectionProps) {
  const t = CONTENT[lang];

  return (
    <section id="events" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <p className="text-xs sm:text-sm font-medium text-[#9B1B26] tracking-[0.14em] mb-3">
            {t.events.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#241410] mb-4">
            {t.events.title}
          </h2>
          <GamosaDiamondDivider className="w-44 mx-auto my-4" />
          <p className="text-sm sm:text-base text-[#634B42] leading-relaxed">
            {t.events.subtitle}
          </p>
        </div>

        {/* Two Dedicated Celebration Panels: Wedding (11 Dec) & Reception (13 Dec) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {t.events.items.map((event) => (
            <article
              key={event.id}
              className="relative bg-[#FFFDF8] border border-[#AD7C28]/40 flex flex-col justify-between transition-colors duration-150 hover:border-[#9B1B26]/55"
            >
              {/* Subtle woven top accent rule */}
              <div className="h-1.5 w-full bg-[#9B1B26]" aria-hidden="true" />

              <div className="p-7 sm:p-10 flex-1 flex flex-col justify-between">
                <div>
                  {/* Event index & weekday metadata (clean unboxed text) */}
                  <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#AD7C28]/25">
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-[#634B42]">
                      <span className="font-medium text-[#9B1B26]">{event.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{event.weekday}</span>
                      <span aria-hidden="true">·</span>
                      <span>{event.monthYear}</span>
                    </div>
                  </div>

                  {/* Archival Date Figure + Event Heading */}
                  <div className="flex items-baseline gap-5 sm:gap-6 mb-5">
                    <span className="font-display tabular-digits text-6xl sm:text-7xl font-semibold text-[#AD7C28] leading-none shrink-0">
                      {event.dayNumber}
                    </span>
                    <div>
                      <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#241410] leading-tight">
                        {event.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-[#9B1B26]">
                        {event.venueNote}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#4B362E] leading-relaxed mb-7">
                    {event.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#AD7C28]/20 space-y-5">
                  <div className="flex items-start gap-2.5 text-sm text-[#634B42]">
                    <MapPin className="w-4 h-4 text-[#9B1B26] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{event.addressLine}</span>
                  </div>

                  <a
                    href={event.calendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3 bg-[#FAF5EA] text-[#241410] border border-[#AD7C28]/45 text-sm font-medium hover:bg-[#9B1B26] hover:text-[#FFFDF8] hover:border-[#9B1B26] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <CalendarPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.events.addToCalendar}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
