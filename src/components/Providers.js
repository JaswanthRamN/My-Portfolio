'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';

export const FONT_SIZES = ['100%', '112.5%', '125%'];
const PrefsContext = createContext({ light: false, calm: false, fontStep: 0, toggleTheme() {}, toggleCalm() {}, bumpFont() {} });
export const usePrefs = () => useContext(PrefsContext);

export default function Providers({ children }) {
  const [light, setLight] = useState(false);
  const [calm, setCalm] = useState(false);
  const [fontStep, setFontStep] = useState(0);

  // The inline script in <head> already set the classes before first paint; mirror them in state.
  useEffect(() => {
    const root = document.documentElement;
    setLight(root.classList.contains('light'));
    setCalm(root.classList.contains('calm'));
    const i = FONT_SIZES.indexOf(root.style.fontSize);
    setFontStep(i < 0 ? 0 : i);
  }, []);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const next = !root.classList.contains('light');
    root.classList.add('theme-fade');
    root.classList.toggle('light', next);
    setLight(next);
    try {
      localStorage.setItem('theme', next ? 'light' : 'dark');
    } catch (e) {}
    setTimeout(() => root.classList.remove('theme-fade'), 400);
  }, []);

  const toggleCalm = useCallback(() => {
    const root = document.documentElement;
    const next = !root.classList.contains('calm');
    root.classList.toggle('calm', next);
    setCalm(next);
    try {
      localStorage.setItem('calm', next ? '1' : '0');
    } catch (e) {}
  }, []);

  const bumpFont = useCallback((delta) => {
    setFontStep((cur) => {
      const next = Math.max(0, Math.min(FONT_SIZES.length - 1, cur + delta));
      document.documentElement.style.fontSize = next === 0 ? '' : FONT_SIZES[next];
      try {
        localStorage.setItem('fs', String(next));
      } catch (e) {}
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ light, calm, fontStep, toggleTheme, toggleCalm, bumpFont }),
    [light, calm, fontStep, toggleTheme, toggleCalm, bumpFont]
  );

  return (
    <PrefsContext.Provider value={value}>
      <MotionConfig reducedMotion={calm ? 'always' : 'user'}>{children}</MotionConfig>
    </PrefsContext.Provider>
  );
}
