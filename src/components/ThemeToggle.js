'use client';

import { useEffect, useState } from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';

export default function ThemeToggle({ className = '' }) {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    setIsLight(document.documentElement.classList.contains('light'));
  }, []);

  const toggle = () => {
    const next = !isLight;
    const root = document.documentElement;
    root.classList.add('theme-fade');
    root.classList.toggle('light', next);
    setIsLight(next);
    try {
      localStorage.setItem('theme', next ? 'light' : 'dark');
    } catch (e) {}
    setTimeout(() => root.classList.remove('theme-fade'), 400);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      title={isLight ? 'Dark mode' : 'Light mode'}
      className={`w-10 h-10 flex items-center justify-center rounded-lg text-gray-400 hover:text-cyan-400 border border-dark-700/50 transition-colors ${className}`}
    >
      {isLight ? <FaMoon className="w-4 h-4" /> : <FaSun className="w-4 h-4" />}
    </button>
  );
}
