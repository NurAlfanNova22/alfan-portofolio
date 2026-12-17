'use client';

import { useEffect, useRef } from 'react';

/*
 * Interactive tube cursor background.
 * Powered by threejs-components (https://github.com/9d77v/threejs-components),
 * demo licensed CC BY-NC-SA 4.0 — non-commercial use, keep attribution.
 */

const DARK = {
  colors: ['#f967fb', '#53bc28', '#6958d5'],
  lights: {
    intensity: 220,
    colors: ['#83f36e', '#fe8a2e', '#ff008a', '#60aed5'],
  },
};

const LIGHT = {
  colors: ['#8b5cf6', '#0ea5e9', '#f472b6'],
  lights: {
    intensity: 110,
    colors: ['#6366f1', '#0ea5e9', '#f472b6', '#a78bfa'],
  },
};

const isDark = () =>
  typeof document !== 'undefined' && document.documentElement.classList.contains('dark');

const randomColor = () =>
  '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

const randomColors = (count) => new Array(count).fill(0).map(randomColor);

export const BackgroundFX = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let app = null;
    let cancelled = false;

    const start = async () => {
      const { default: TubesCursor } = await import(
        'threejs-components/build/cursors/tubes1.min.js'
      );
      if (cancelled) return;

      const palette = isDark() ? DARK : LIGHT;
      app = TubesCursor(canvas, {
        tubes: {
          colors: palette.colors,
          lights: palette.lights,
        },
      });
    };

    // Load after first paint so the hero content is not blocked by the 3D bundle.
    const idle = window.requestIdleCallback ?? ((cb) => window.setTimeout(cb, 200));
    idle(start);

    const handleThemeChange = () => {
      if (!app) return;
      const palette = isDark() ? DARK : LIGHT;
      app.tubes.setColors(palette.colors);
      app.tubes.setLightsColors(palette.lights.colors);
      app.tubes.setLightsIntensity(palette.lights.intensity);
    };

    // Recolor tubes on click, like the reference demo, but ignore clicks on
    // real controls so navigation/buttons keep their behavior.
    const handleClick = (event) => {
      if (!app) return;
      if (event.target.closest('a, button, input, textarea, select, [role="button"]')) return;
      app.tubes.setColors(randomColors(3));
      app.tubes.setLightsColors(randomColors(4));
    };

    const observer = new MutationObserver(handleThemeChange);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('click', handleClick);

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener('click', handleClick);
      if (app) app.dispose();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-dot-grid opacity-60" />
      <div className="absolute inset-0 bg-noise" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50/70 dark:to-slate-950/70" />
    </div>
  );
};
