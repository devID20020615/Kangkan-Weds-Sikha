import React, { useCallback, useEffect, useState } from 'react';
import { Lang } from './data/content';
import { CeremonialReveal } from './components/CeremonialReveal';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StoryAndHeritage } from './components/StoryAndHeritage';
import { EventsSection } from './components/EventsSection';
import { VenueSection } from './components/VenueSection';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!curtainOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [curtainOpen]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((current) => (current === msg ? null : current));
    }, 3200);
  }, []);

  const handleEnterInvitation = () => {
    setCurtainOpen(true);
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'as' ? 'en' : 'as'));
  };

  const handleReplayCurtain = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurtainOpen(false);
  };

  return (
    <div className="relative min-h-screen text-[#241410]">
      {/* Woven Vertical Phulam Gamosa Selvedges Framing Wide Desktop Viewports */}
      <div
        className="gamosa-selvedge-v hidden xl:block fixed inset-y-0 left-0 w-[18px] z-30 border-r border-[#AD7C28]/45 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="gamosa-selvedge-v hidden xl:block fixed inset-y-0 right-0 w-[18px] z-30 border-l border-[#AD7C28]/45 pointer-events-none"
        aria-hidden="true"
      />

      {/* Ceremonial Gamosa & Fulam Jaapi Arrival Reveal */}
      <CeremonialReveal
        lang={lang}
        onToggleLang={handleToggleLang}
        isOpen={curtainOpen}
        onEnter={handleEnterInvitation}
      />

      {/* Top Woven Gamosa Trim + 3-Zone Navigation Bar */}
      <div className="gamosa-border-h w-full" aria-hidden="true" />
      <Navbar lang={lang} />

      <main className="xl:px-5">
        <HeroSection lang={lang} onSetLang={setLang} />

        <div className="gamosa-border-h w-full" aria-hidden="true" />
        <StoryAndHeritage lang={lang} />

        <EventsSection lang={lang} />

        <div className="gamosa-border-h w-full" aria-hidden="true" />
        <VenueSection lang={lang} onNotify={showToast} />
      </main>

      <Footer lang={lang} onReplayCurtain={handleReplayCurtain} />

      {/* Subtle Non-Intrusive Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 bg-[#241410] text-[#FFFDF8] text-xs sm:text-sm font-medium border border-[#AD7C28]/50 shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
