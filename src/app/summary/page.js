import Link from 'next/link';
import { PROJECTS, HERO, EXPERIENCE, EDUCATION, PERSONAL_INFO } from '@/utils/constants';
import PrintButton from '@/components/PrintButton';

export const metadata = {
  title: '30-second summary | Jaswanth Ram Nagabhyrava',
  description: 'Data Analyst in 30 seconds: role, strongest projects, tools and how to reach me.',
  alternates: { canonical: '/summary' },
};

const TOP = ['supply-chain-digital-twin', 'automotive-ops', 'support-sla'].map((id) => PROJECTS.find((p) => p.id === id));
const TOOLS = ['SQL', 'Python', 'Power BI', 'Tableau', 'Salesforce', 'NetSuite', 'dbt', 'Airflow', 'Snowflake', 'Redshift', 'PostgreSQL', 'AWS'];

export default function Summary() {
  return (
    <section className="section-padding pt-32 md:pt-36">
      <div className="container-custom max-w-4xl">
        <Link href="/" className="flex w-fit items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors mb-8 print:hidden">
          <span aria-hidden="true">←</span> Full portfolio
        </Link>
        <div><span className="section-label">30-second summary</span></div>
        <h1 className="section-title !text-left mt-2">{PERSONAL_INFO.name}</h1>
        <p className="text-cyan-400 font-semibold mb-4">Data Analyst · CRM · ERP · Supply Chain · {PERSONAL_INFO.location}</p>
        <p className="text-lg text-gray-300 leading-relaxed mb-8">{HERO.subheadline}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {HERO.impactStats.map((s) => (
            <div key={s.label} className="glass-card p-5">
              <div className="text-3xl font-bold gradient-text-static">{s.value}</div>
              <div className="text-xs text-gray-500 mt-1">{s.label.replace(' · at work', '')}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold text-white mb-4">Three projects worth a look</h2>
        <ul className="space-y-4 mb-12">
          {TOP.map((p) => (
            <li key={p.id} className="glass-card p-5">
              <h3 className="font-bold text-white mb-1">{p.title}</h3>
              <p className="text-sm text-gray-300 leading-relaxed mb-3">{p.findings[0]}. <span className="text-gray-500">(synthetic data)</span></p>
              <div className="flex flex-wrap gap-4 text-sm print:hidden">
                {p.caseStudy && <Link href={p.caseStudy} className="text-cyan-400 hover:underline">Case study →</Link>}
                {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Live demo ↗</a>}
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400">GitHub ↗</a>
              </div>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-bold text-white mb-4">Tools</h2>
        <div className="flex flex-wrap gap-2 mb-12">
          {TOOLS.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        <h2 className="text-2xl font-bold text-white mb-4">Experience and education</h2>
        <ul className="space-y-2 text-gray-300 mb-12">
          {EXPERIENCE.map((e) => (
            <li key={e.role + e.period}>
              <span className="font-semibold text-white">{e.role}</span>, {e.organization} <span className="text-gray-500">· {e.period}</span>
            </li>
          ))}
          {EDUCATION.map((e) => (
            <li key={e.degree}>
              <span className="font-semibold text-white">{e.degree}</span>, {e.institution}
              {e.period ? <span className="text-gray-500"> · {e.period}</span> : null}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-3 print:hidden">
          <a href={`mailto:${PERSONAL_INFO.email}`} className="btn-primary text-sm !px-6 !py-3">Email me</a>
          <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm px-5 py-3 rounded-lg border border-dark-700/60 text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors">LinkedIn</a>
          <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-sm px-5 py-3 rounded-lg border border-dark-700/60 text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors">GitHub</a>
          <PrintButton className="ml-2" />
        </div>
        <p className="hidden print:block text-sm mt-6">{PERSONAL_INFO.email} · {PERSONAL_INFO.linkedin}</p>
      </div>
    </section>
  );
}
