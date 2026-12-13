'use client';

import { useEffect, useRef, useState } from 'react';
import { FaArrowUp, FaTimes, FaKeyboard } from 'react-icons/fa';
import { usePrefs } from './Providers';

export const CHAT_EVENT = 'portfolio:chat-open';
export const HELP_EVENT = 'portfolio:shortcuts';
export const PALETTE_EVENT = 'portfolio:palette';

const ROWS = [
  ['Ctrl K', 'Search and jump anywhere'],
  ['/', 'Open the chat assistant'],
  ['T', 'Switch dark / light mode'],
  ['C', 'Calm mode (reduce motion)'],
  ['?', 'Show this list'],
  ['Esc', 'Close a popup'],
];

export default function Shortcuts() {
  const { toggleTheme, toggleCalm } = usePrefs();
  const [help, setHelp] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const closeRef = useRef(null);
  const fns = useRef({});
  fns.current = { toggleTheme, toggleCalm };

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const onHelp = () => setHelp(true);
    window.addEventListener(HELP_EVENT, onHelp);
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target;
      const tag = t?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t?.isContentEditable) return;
      if (e.key === 'Escape') return setHelp(false);
      if (e.key === '/') {
        e.preventDefault();
        window.dispatchEvent(new Event(CHAT_EVENT));
      } else if (e.key === 't' || e.key === 'T') fns.current.toggleTheme();
      else if (e.key === 'c' || e.key === 'C') fns.current.toggleCalm();
      else if (e.key === '?') setHelp((h) => !h);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(HELP_EVENT, onHelp);
    };
  }, []);

  useEffect(() => {
    if (help) setTimeout(() => closeRef.current?.focus(), 50);
  }, [help]);

  const toTop = () => {
    const calm = document.documentElement.classList.contains('calm');
    window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <>
      {showTop && (
        <button
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          className="fixed z-[55] bottom-5 left-4 sm:left-6 w-12 h-12 flex items-center justify-center rounded-full border border-dark-700/60 bg-dark-900/90 backdrop-blur text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 shadow-lg transition-colors"
        >
          <FaArrowUp className="w-4 h-4" />
        </button>
      )}

      {help && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" onClick={() => setHelp(false)}>
          <div className="absolute inset-0 bg-dark-950/80 backdrop-blur-sm" />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Keyboard shortcuts"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-2xl border border-dark-700/60 bg-dark-900 p-6 shadow-2xl"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setHelp(false)}
              aria-label="Close"
              className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-cyan-400"
            >
              <FaTimes />
            </button>
            <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
              <FaKeyboard className="text-cyan-400" /> Keyboard shortcuts
            </h2>
            <ul className="space-y-3">
              {ROWS.map(([k, d]) => (
                <li key={k} className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-gray-300">{d}</span>
                  <kbd className="min-w-[2rem] text-center px-2 py-1 rounded-md border border-dark-700/70 bg-dark-800 text-cyan-300 text-xs font-mono">{k}</kbd>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
