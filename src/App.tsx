'use client';

import React, { useEffect, useState } from 'react';
import { SimpleEditorialIntro } from './components/intro/SimpleEditorialIntro';
import { Navbar } from './components/public/Navbar';
import { HeroSection } from './components/public/HeroSection';
import { SkillsSection } from './components/public/SkillsSection';
import { EducationSection } from './components/public/EducationSection';
import { ContactSection } from './components/public/ContactSection';
import { Footer } from './components/public/Footer';

const THEME_STORAGE_KEY = 'ilham_theme_mode_v2';
const INTRO_SESSION_KEY = 'ilham_editorial_intro_seen';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [showIntro, setShowIntro] = useState<boolean>(false);
  const [ready, setReady] = useState<boolean>(false);

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      const initialTheme: 'light' | 'dark' =
        savedTheme === 'dark' ? 'dark' : 'light';
      setTheme(initialTheme);
      document.documentElement.classList.toggle('dark', initialTheme === 'dark');

      const alreadySeenIntro =
        window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
      if (!alreadySeenIntro) {
        setShowIntro(true);
      }
    } catch {
      document.documentElement.classList.remove('dark');
    } finally {
      setReady(true);
    }
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleIntroComplete = () => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setShowIntro(false);
  };

  if (!ready) {
    return <div className="min-h-screen bg-[#f8fafc] dark:bg-[#09090b]" />;
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#111827] dark:bg-[#09090b] dark:text-slate-100 transition-colors duration-300">
      {showIntro && <SimpleEditorialIntro onComplete={handleIntroComplete} />}

      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main>
        <HeroSection theme={theme} />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
