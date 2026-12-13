import Link from 'next/link';
import { PERSONAL_INFO } from '@/utils/constants';
import PrintButton from './PrintButton';

export default function ProjectCaseStudy({ project }) {
  const metrics = Object.entries(project.metrics);
  return (
    <article className="section-padding pt-32 md:pt-36">
      <div className="container-custom max-w-4xl">
        <Link href="/#projects" className="flex w-fit items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors mb-8 print:hidden">
          <span aria-hidden="true">←</span> Back to projects
        </Link>

        <div><span className="section-label">Case study</span></div>
        <h1 className="section-title !text-left mt-2">{project.title}</h1>
        <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-8">{project.tagline}.</p>

        <div className="flex flex-wrap items-center gap-3 mb-6 print:hidden">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm !px-5 !py-2.5">
            Code on GitHub
          </a>
          <PrintButton className="ml-2" />
        </div>
        <div className="flex flex-wrap gap-2 mb-14">
          {project.stack.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-3">The question</h2>
          <p className="text-gray-400 leading-relaxed">{project.context}</p>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-1">What I found</h2>
          <p className="text-xs text-gray-500 mb-5">Synthetic data</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {metrics.map(([k, v]) => (
              <div key={k} className="glass-card p-5">
                <div className="text-[11px] uppercase tracking-wider text-gray-500 mb-1">{k}</div>
                <div className="text-3xl font-bold gradient-text-static tabular-nums">{v}</div>
              </div>
            ))}
          </div>
          <ul className="space-y-4">
            {project.findings.map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-cyan-400/70 flex-shrink-0" />
                <span className="text-gray-300 leading-relaxed">{t}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-3">How I built it</h2>
          <p className="text-gray-400 leading-relaxed mb-5">{project.approach}</p>
          <ul className="space-y-3">
            {project.impact.map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-emerald-400/60 flex-shrink-0" />
                <span className="text-gray-400 leading-relaxed">{t}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-3">What this does not show</h2>
          <p className="text-gray-400 leading-relaxed">{project.limits}</p>
        </section>

        {project.related && (
          <p className="mb-10 print:hidden">
            <Link href={project.related.href} className="text-cyan-400 hover:underline">{project.related.label} →</Link>
          </p>
        )}

        <div className="glass-card p-6 text-center print:hidden">
          <p className="text-gray-300 mb-4">Want to talk about this project, or something like it?</p>
          <a href={`mailto:${PERSONAL_INFO.email}`} className="btn-primary text-sm !px-6 !py-3">Email me</a>
        </div>
      </div>
    </article>
  );
}
