'use client';

import { FaSun, FaMoon } from 'react-icons/fa';
import { usePrefs } from './Providers';

export default function ThemeToggle({ className = '' }) {
  const { light, toggleTheme } = usePrefs();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}
      title={light ? 'Dark mode (T)' : 'Light mode (T)'}
      className={`w-10 h-10 flex items-center justify-center rounded-lg text-gray-400 hover:text-cyan-400 border border-dark-700/50 transition-colors ${className}`}
    >
      {light ? <FaMoon className="w-4 h-4" /> : <FaSun className="w-4 h-4" />}
    </button>
  );
}
