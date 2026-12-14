'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { PERSONAL_INFO } from '@/utils/constants';
import ThemeToggle from '@/components/ThemeToggle';
import CalmToggle from '@/components/CalmToggle';
import { FaSearch } from 'react-icons/fa';
import { PALETTE_EVENT } from '@/components/Shortcuts';

const navItems = [
  { label: 'Work', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Process', id: 'process' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      setIsScrolled(window.scrollY > 50);
      if (!isHome) {
        setActiveSection('');
        return;
      }
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPos = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && sections[i].offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const scrollToSection = (sectionId) => {
    setMobileOpen(false);
    if (!isHome) {
      router.push(sectionId === 'hero' ? '/' : `/#${sectionId}`);
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      const calm = document.documentElement.classList.contains('calm');
      window.scrollTo({ top: offsetPosition, behavior: calm ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'header-glass' : 'bg-transparent'
        }`}
      >
        <nav className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={() => scrollToSection('hero')}
              className="relative group"
              aria-label="Go to top"
            >
              <span className="text-xl font-bold text-white tracking-tight">
                {PERSONAL_INFO.name.split(' ')[0]}
              </span>
              <span className="text-xl font-bold gradient-text-static">.</span>
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-sky-500 group-hover:w-full transition-all duration-300" />
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                    activeSection === item.id
                      ? 'text-cyan-400'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute inset-0 rounded-lg"
                      style={{ background: 'rgb(var(--cyan-500) / 0.12)', border: '1px solid rgb(var(--cyan-500) / 0.3)' }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              ))}
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event(PALETTE_EVENT))}
                aria-label="Search and jump (Ctrl K)"
                title="Search (Ctrl K)"
                className="ml-3 w-10 h-10 flex items-center justify-center rounded-lg text-gray-400 hover:text-cyan-400 border border-dark-700/50 transition-colors"
              >
                <FaSearch className="w-4 h-4" />
              </button>
              <ThemeToggle className="ml-2" />
              <CalmToggle className="ml-2" />
              <motion.a
                href={`mailto:${PERSONAL_INFO.email}`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary text-sm ml-4 !px-5 !py-2.5"
              >
                Let's Talk
              </motion.a>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="relative w-10 h-10 flex items-center justify-center"
              aria-label="Toggle menu"
            >
              <div className="flex flex-col gap-1.5">
                <motion.span
                  animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  className="w-6 h-[2px] bg-white block origin-center transition-colors"
                />
                <motion.span
                  animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  className="w-6 h-[2px] bg-white block"
                />
                <motion.span
                  animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  className="w-6 h-[2px] bg-white block origin-center transition-colors"
                />
              </div>
            </button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-dark-950/95 backdrop-blur-2xl" />

            <div className="relative pt-28 px-8">
              <div className="flex flex-col gap-2">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ delay: i * 0.08 }}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left text-3xl font-bold text-gray-300 hover:text-cyan-400 py-4 border-b border-dark-800/30 transition-colors group flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <span className="text-sm text-gray-700 font-mono group-hover:text-cyan-600 transition-colors">0{i + 1}</span>
                  </motion.button>
                ))}
                <div className="mt-6 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      window.dispatchEvent(new Event(PALETTE_EVENT));
                    }}
                    className="flex items-center gap-2 px-4 h-10 text-sm font-medium rounded-lg border border-dark-700/50 text-gray-400 hover:text-cyan-400 transition-colors"
                  >
                    <FaSearch className="w-4 h-4" /> Search
                  </button>
                  <CalmToggle label />
                </div>
                <motion.a
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ delay: 0.4 }}
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="btn-primary mt-8 justify-center text-lg"
                >
                  Let's Talk
                </motion.a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
