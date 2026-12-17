'use client';

import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { Projects } from './Projects';
import { Experience } from './Experience';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { CursorGlow } from './CursorGlow';
import { BackgroundFX } from './BackgroundFX';

export const AppWrapper = () => {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const saved = localStorage.getItem('theme');
      const isDark = saved
        ? saved === 'dark'
        : document.documentElement.classList.contains('dark');
      setDarkMode(isDark);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const applyTheme = (nextDark) => {
    setDarkMode(nextDark);
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', nextDark);
    document.documentElement.style.colorScheme = nextDark ? 'dark' : 'light';
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-[100dvh] bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <BackgroundFX />
        <CursorGlow enabled={darkMode} />
        <Navbar darkMode={darkMode} toggleDarkMode={() => applyTheme(!darkMode)} />
        <main>
          <Hero data={portfolioData} />
          <Projects projects={portfolioData.projects} />
          <Experience
            experiences={portfolioData.experiences}
            education={portfolioData.education}
          />
          <Contact personal={portfolioData.personal} />
        </main>
        <Footer personal={portfolioData.personal} />
      </div>
    </MotionConfig>
  );
};
