'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { FaSearch } from 'react-icons/fa';
import { PROJECTS, SKILLS, PERSONAL_INFO } from '@/utils/constants';
import { NOTES } from '@/data/notes';
import { FILTER_EVENT, skillProjectIds, showProjectsForSkill } from '@/utils/projectFilters';
import { usePrefs } from './Providers';
import { SKINS, setSkin } from '@/utils/skin';
import { CHAT_EVENT, HELP_EVENT, PALETTE_EVENT } from './Shortcuts';

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [idx, setIdx] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();
  const { toggleTheme, toggleCalm, bumpFont } = usePrefs();

  const close = () => {
    setOpen(false);
    setQuery('');
    setIdx(0);
  };

  const items = useMemo(() => {
    const smooth = () => (document.documentElement.classList.contains('calm') ? 'auto' : 'smooth');
    const goSection = (id) => () => {
      if (pathname === '/') {
        const el = document.getElementById(id);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: smooth() });
      } else router.push(`/#${id}`);
    };
    const goPage = (href) => () => router.push(href);
    const ext = (href) => () => window.open(href, '_blank', 'noopener');
    const list = [
      { g: 'Go to', label: 'Projects', run: goSection('projects') },
      { g: 'Go to', label: 'Which fix works best? (explorer)', k: 'simulation supply chain try', run: goSection('explore') },
      { g: 'Go to', label: 'Experience', run: goSection('experience') },
      { g: 'Go to', label: 'How I work', k: 'process', run: goSection('process') },
      { g: 'Go to', label: 'Skills', run: goSection('skills') },
      { g: 'Go to', label: 'Contact', k: 'email hire', run: goSection('contact') },
      { g: 'Go to', label: '30-second summary', k: 'recruiter quick short', run: goPage('/summary') },
      { g: 'Go to', label: 'Notes', k: 'blog writing posts', run: goPage('/notes') },
      ...PROJECTS.filter((p) => p.caseStudy).map((p) => ({ g: 'Case study', label: p.title, k: 'case study', run: goPage(p.caseStudy) })),
      ...NOTES.map((n) => ({ g: 'Note', label: n.title, k: 'blog post', run: goPage(`/notes/${n.slug}`) })),
      ...PROJECTS.map((p) => ({
        g: 'Project',
        label: p.title,
        k: p.stack.join(' '),
        run: () => {
          if (pathname !== '/') return router.push('/#projects');
          window.dispatchEvent(new CustomEvent(FILTER_EVENT, { detail: { key: `project:${p.id}`, label: p.title, ids: [p.id] } }));
          const el = document.getElementById('project-filters');
          if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 96, behavior: smooth() });
        },
      })),
      ...Object.values(SKILLS)
        .flat()
        .map((s) => {
          const n = skillProjectIds(s).length;
          return {
            g: 'Skill',
            label: n ? `${s} (${n} ${n === 1 ? 'project' : 'projects'})` : s,
            k: s,
            run: () => (n && pathname === '/' ? showProjectsForSkill(s) : router.push('/#skills')),
          };
        }),
      ...SKINS.map((x) => ({ g: 'Action', label: `Style: ${x.label}`, k: 'theme look design', run: () => setSkin(x.id) })),
      { g: 'Action', label: 'Switch dark / light mode', k: 'theme', run: toggleTheme },
      { g: 'Action', label: 'Calm mode (reduce motion)', k: 'animation', run: toggleCalm },
      { g: 'Action', label: 'Larger text', k: 'font size zoom', run: () => bumpFont(1) },
      { g: 'Action', label: 'Smaller text', k: 'font size', run: () => bumpFont(-1) },
      { g: 'Action', label: 'Open chat assistant', k: 'ask question', run: () => window.dispatchEvent(new Event(CHAT_EVENT)) },
      { g: 'Action', label: 'Keyboard shortcuts', run: () => window.dispatchEvent(new Event(HELP_EVENT)) },
      { g: 'Action', label: 'Email Jaswanth', run: () => (window.location.href = `mailto:${PERSONAL_INFO.email}`) },
      { g: 'Action', label: 'Open LinkedIn', run: ext(PERSONAL_INFO.linkedin) },
      { g: 'Action', label: 'Open GitHub', run: ext(PERSONAL_INFO.github) },
    ];
    return list;
  }, [pathname, router, toggleTheme, toggleCalm, bumpFont]);

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return items.filter((i) => i.g === 'Go to' || i.g === 'Case study').slice(0, 9);
    return items
      .filter((i) => {
        const hay = `${i.label} ${i.k || ''} ${i.g}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      })
      .slice(0, 12);
  }, [items, query]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener(PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(PALETTE_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 30);
  }, [open]);

  useEffect(() => setIdx(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [idx]);

  const choose = (item) => {
    if (!item) return;
    close();
    setTimeout(item.run, 60);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIdx((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIdx((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(results[idx]);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]" onClick={close}>
      <div className="absolute inset-0 bg-dark-950/80 backdrop-blur-sm" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search and jump"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
        className="relative w-full max-w-xl rounded-2xl border border-dark-700/60 bg-dark-900 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 border-b border-dark-700/50">
          <FaSearch className="w-4 h-4 text-gray-500" aria-hidden="true" />
          <input
            ref={inputRef}
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, skills, notes, actions…"
            aria-label="Search"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[idx] ? `pal-${idx}` : undefined}
            className="flex-1 min-w-0 py-4 bg-transparent text-white placeholder-gray-500 outline-none"
          />
          <kbd className="hidden sm:inline text-[11px] px-1.5 py-0.5 rounded border border-dark-700/70 text-gray-500">Esc</kbd>
        </div>
        <ul id="palette-list" role="listbox" ref={listRef} className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-gray-500">Nothing found. Try the chat assistant.</li>}
          {results.map((r, i) => (
            <li
              key={`${r.g}-${r.label}`}
              id={`pal-${i}`}
              role="option"
              aria-selected={i === idx}
              onMouseMove={() => setIdx(i)}
              onClick={() => choose(r)}
              className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg cursor-pointer text-sm ${
                i === idx ? 'bg-cyan-500/15 text-white' : 'text-gray-300'
              }`}
            >
              <span className="truncate">{r.label}</span>
              <span className="text-[11px] uppercase tracking-wider text-gray-500 flex-shrink-0">{r.g}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
