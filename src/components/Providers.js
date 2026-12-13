'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';

const PrefsContext = createContext({ light: false, calm: false, toggleTheme() {}, toggleCalm() {} });
export const usePrefs = () => useContext(PrefsContext);

export default function Providers({ children }) {
  const [light, setLight] = useState(false);
  const [calm, setCalm] = useState(false);

  // The inline script in <head> already set the classes before first paint; mirror them in state.
  useEffect(() => {
    const root = document.documentElement;
    setLight(root.classList.contains('light'));
    setCalm(root.classList.contains('calm'));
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

  const value = useMemo(() => ({ light, calm, toggleTheme, toggleCalm }), [light, calm, toggleTheme, toggleCalm]);

  return (
    <PrefsContext.Provider value={value}>
      <MotionConfig reducedMotion={calm ? 'always' : 'user'}>{children}</MotionConfig>
    </PrefsContext.Provider>
  );
}
