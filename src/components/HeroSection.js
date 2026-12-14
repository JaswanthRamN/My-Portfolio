import { HERO, PERSONAL_INFO, AVAILABILITY } from '@/utils/constants';
import HeroFigure from './HeroFigure';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

const GLANCE = [
  ['Role', 'Data Analyst'],
  ['Experience', '4+ years in sales, operations and supply chain analytics'],
  ['Now', 'Data Analyst at Rishi Inc'],
  ['Based in', PERSONAL_INFO.location],
  ['Education', 'M.S. Information Systems, UMBC'],
  ['Works with', 'SQL, Python, dbt, Power BI, Tableau'],
];

export default function HeroSection() {
  return (
    <section id="hero" className="relative pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="container-custom">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 items-start">
          <div>
            <p className="hero-prompt font-mono text-sm text-gray-400 mb-6">{PERSONAL_INFO.name}</p>
            <h1 className="hero-title text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.1] tracking-tight text-white max-w-[20ch] sm:max-w-[24ch]">
              I connect CRM and ERP data, then build the reports teams use to decide.
            </h1>
            <p className="mt-6 text-lg text-gray-400 leading-relaxed max-w-[58ch]">{HERO.subheadline}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">View projects</a>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="btn-secondary">Email me</a>
              <span className="flex items-center gap-1 ml-1">
                {[
                  { href: PERSONAL_INFO.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
                  { href: PERSONAL_INFO.github, icon: FaGithub, label: 'GitHub' },
                  { href: `mailto:${PERSONAL_INFO.email}`, icon: FaEnvelope, label: 'Email' },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={label !== 'Email' ? '_blank' : undefined}
                    rel={label !== 'Email' ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    className="p-2.5 text-gray-500 hover:text-cyan-400 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </span>
            </div>
          </div>

          <HeroFigure />
        </div>

        <div className="mt-14 md:mt-20 border-t border-dark-700/60 pt-8 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <aside aria-label="At a glance">
            <p className="font-mono text-xs text-gray-500 mb-3">At a glance</p>
            <dl className="divide-y divide-dark-700/60">
              {[...GLANCE, ...(AVAILABILITY.open ? [['Status', AVAILABILITY.text]] : [])].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 py-2 text-sm">
                  <dt className="font-mono text-gray-500">{k}</dt>
                  <dd className="text-gray-200">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
          <div>
            <p className="font-mono text-xs text-gray-500 mb-3">From my current role</p>
            <dl className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {HERO.impactStats.map((stat) => (
                <div key={stat.value}>
                  <dt className="font-mono text-4xl font-semibold text-white tabular-nums">{stat.value}</dt>
                  <dd className="mt-1 text-sm text-gray-400 max-w-[26ch]">{stat.label.split(' · ')[0]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
