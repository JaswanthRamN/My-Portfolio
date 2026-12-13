'use client';

import { tc } from '@/utils/themeColor';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PROJECTS } from '@/utils/constants';
import { FaGithub, FaChartLine, FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa';
import { AnimatedSection, AnimatedItem } from './AnimatedSection';
import { PRESET_FILTERS, FILTER_EVENT } from '@/utils/projectFilters';

const accentColors = ['#14b8a6', '#f59e0b', '#f59e0b'];

function TiltCard({ children, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['3deg', '-3deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-3deg', '3deg']);

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const accentColor = accentColors[index % accentColors.length];
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
    >
      <TiltCard className="perspective-[1000px]">
        <div className="project-card group" style={{ '--accent': accentColor }}>
          {/* Animated border glow */}
          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{
            background: `linear-gradient(135deg, ${accentColor}15, transparent 50%, ${accentColor}10)`,
          }} />

          <div className="relative p-8 md:p-10">
            {/* Top row: Number + Title + GitHub */}
            <div className="flex items-start justify-between gap-4 mb-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[11px] font-bold tracking-[0.3em] uppercase" style={{ color: tc(accentColor, 0.95) }}>
                    Project {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="h-[1px] flex-1 max-w-[60px]" style={{ background: `linear-gradient(90deg, ${accentColor}40, transparent)` }} />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors duration-500">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-lg leading-relaxed">
                  {project.tagline}
                </p>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-lg text-sm font-semibold text-dark-950 bg-cyan-400 hover:bg-cyan-300 transition-colors"
                  >
                    <FaExternalLinkAlt className="w-3.5 h-3.5" />
                    Try the live demo
                  </a>
                )}
                {project.caseStudy && (
                  <Link
                    href={project.caseStudy}
                    className={`inline-flex items-center gap-2 mt-4 ${project.demo ? 'ml-3' : ''} px-4 py-2 rounded-lg text-sm font-semibold text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/10 transition-colors`}
                  >
                    Read the case study
                    <FaArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
              {project.github && (
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on GitHub`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 flex items-center justify-center rounded-xl border border-dark-700/50 text-gray-500 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300 flex-shrink-0"
                >
                  <FaGithub className="w-5 h-5" />
                </motion.a>
              )}
            </div>

            {/* Key findings */}
            <div className="mb-8">
            {project.findings && (
              <div className="p-5 rounded-xl border border-cyan-500/20" style={{ background: 'rgba(20, 184, 166, 0.04)' }}>
                <h4 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300 mb-4">
                  What I found
                  <span className="normal-case tracking-normal font-medium text-gray-500">(synthetic data)</span>
                </h4>
                <ul className="space-y-3">
                  {project.findings.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400/70 flex-shrink-0" />
                      <span className="text-gray-300 leading-relaxed text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            </div>

            {/* Details (collapsed by default; content stays in the page HTML) */}
            <button
              type="button"
              onClick={() => setIsExpanded((v) => !v)}
              aria-expanded={isExpanded}
              className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
            >
              {isExpanded ? 'Hide details' : 'Read details: context, approach, what I built'}
              <FaArrowRight className={`w-3 h-3 transition-transform ${isExpanded ? '-rotate-90' : 'rotate-90'}`} />
            </button>
            <div className={isExpanded ? 'block' : 'hidden'}>
            <div className="mb-8">
              {/* Context & Approach */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-dark-800/30 border border-dark-700/20 hover:border-dark-700/40 transition-colors">
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] mb-3" style={{ color: tc(accentColor, 0.9) }}>
                    Context
                  </h4>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {project.context}
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-dark-800/30 border border-dark-700/20 hover:border-dark-700/40 transition-colors">
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-sky-400/70 mb-3">
                    Approach
                  </h4>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {project.approach}
                  </p>
                </div>
              </div>
            </div>

            {/* Impact Points */}
            <div className="mb-8">
              <h4 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-400/70 mb-4">
                <FaChartLine className="w-3.5 h-3.5" />
                {project.findings ? 'What I built' : 'Impact'}
              </h4>
              <ul className="space-y-3">
                {project.impact.map((point, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                    className="flex items-start gap-3 group/item"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-400/60 flex-shrink-0 group-hover/item:bg-emerald-400 group-hover/item:shadow-[0_0_8px_rgba(0,255,136,0.4)] transition-all" />
                    <span className="text-gray-400 leading-relaxed text-sm group-hover/item:text-gray-300 transition-colors">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            </div>

            {/* Bottom: Metrics + Tech */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pt-6 border-t border-dark-700/20">
              {/* Metrics */}
              <div className="flex flex-wrap gap-10">
                {Object.entries(project.metrics).map(([key, value]) => (
                  <div key={key} className="group/metric">
                    <div className="text-xl font-bold gradient-text-static group-hover/metric:text-glow transition-all">{value}</div>
                    <div className="text-[11px] text-gray-600 uppercase tracking-[0.15em] mt-1 font-medium">{key}</div>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.8 + i * 0.05 }}
                    className="tag"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState({ key: 'all', label: 'All', ids: PROJECTS.map((p) => p.id) });

  useEffect(() => {
    const onFilter = (e) => setFilter(e.detail);
    window.addEventListener(FILTER_EVENT, onFilter);
    return () => window.removeEventListener(FILTER_EVENT, onFilter);
  }, []);

  const visible = PROJECTS.filter((p) => filter.ids.includes(p.id));
  const featured = visible.filter((p) => PROJECTS.indexOf(p) < 4);
  const more = visible.filter((p) => PROJECTS.indexOf(p) >= 4);
  const isCustom = !PRESET_FILTERS.some((f) => f.key === filter.key);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] rounded-full bg-sky-500/[0.03] blur-[120px]" />
      <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-cyan-500/[0.03] blur-[100px]" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-14">
          <AnimatedItem>
            <span className="section-label">Portfolio</span>
          </AnimatedItem>
          <AnimatedItem>
            <h2 className="section-title">
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </AnimatedItem>
          <AnimatedItem>
            <p className="section-subtitle mx-auto">
              Each project starts with a business question and ends with an answer. All use synthetic or public data.
            </p>
          </AnimatedItem>
        </AnimatedSection>

        {/* Filters */}
        <div id="project-filters" className="max-w-6xl mx-auto mb-10 scroll-mt-24">
          <div role="group" aria-label="Filter projects" className="flex flex-wrap justify-center gap-2">
            {PRESET_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={filter.key === f.key}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  filter.key === f.key
                    ? 'border-cyan-500/60 bg-cyan-500/15 text-cyan-300'
                    : 'border-dark-700/50 text-gray-400 hover:text-white hover:border-cyan-500/30'
                }`}
              >
                {f.label}
              </button>
            ))}
            {isCustom && (
              <button
                type="button"
                aria-pressed="true"
                onClick={() => setFilter(PRESET_FILTERS[0])}
                className="px-4 py-2 rounded-full text-sm font-medium border border-cyan-500/60 bg-cyan-500/15 text-cyan-300"
              >
                {filter.key.startsWith('skill:') ? `Skill: ${filter.label}` : filter.label} <span aria-hidden="true">✕</span>
                <span className="sr-only">(clear)</span>
              </button>
            )}
          </div>
          <p className="mt-3 text-center text-xs text-gray-500" aria-live="polite">
            Showing {visible.length} of {PROJECTS.length} projects
          </p>
        </div>

        {/* Featured projects */}
        <div className="space-y-10 max-w-6xl mx-auto">
          {featured.map((project, index) => (
            <ProjectCard key={`${filter.key}-${project.id}`} project={project} index={index} />
          ))}
        </div>

        {/* More projects */}
        {more.length > 0 && (
        <div className="max-w-6xl mx-auto mt-20">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">More projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {more.map((project) => (
              <a
                key={project.id}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-6 rounded-2xl bg-dark-800/30 border border-dark-700/30 hover:border-cyan-500/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h4 className="font-bold text-white group-hover:text-cyan-300 transition-colors">{project.title}</h4>
                  <FaGithub className="w-4 h-4 text-gray-500 group-hover:text-cyan-300 flex-shrink-0 mt-1" aria-label="View on GitHub" />
                </div>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">{project.tagline}</p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 mb-4">
                  {Object.entries(project.metrics).map(([key, value]) => (
                    <div key={key}>
                      <div className="text-sm font-semibold text-gray-200">{value}</div>
                      <div className="text-[11px] text-gray-600 uppercase tracking-[0.15em]">{key}</div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag">{tech}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
