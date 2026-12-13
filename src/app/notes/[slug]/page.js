import Link from 'next/link';
import { notFound } from 'next/navigation';
import { NOTES } from '@/data/notes';
import { PROJECTS, PERSONAL_INFO } from '@/utils/constants';
import PrintButton from '@/components/PrintButton';

export const dynamicParams = false;

export const generateStaticParams = () => NOTES.map((n) => ({ slug: n.slug }));

export function generateMetadata({ params }) {
  const n = NOTES.find((x) => x.slug === params.slug);
  if (!n) return {};
  return {
    title: `${n.title} | Jaswanth Ram Nagabhyrava`,
    description: n.summary,
    alternates: { canonical: `/notes/${n.slug}` },
  };
}

export default function Note({ params }) {
  const n = NOTES.find((x) => x.slug === params.slug);
  if (!n) notFound();
  const project = PROJECTS.find((p) => p.id === n.project);

  return (
    <article className="section-padding pt-32 md:pt-36">
      <div className="container-custom max-w-3xl">
        <Link href="/notes" className="flex w-fit items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors mb-8 print:hidden">
          <span aria-hidden="true">←</span> All notes
        </Link>
        <div className="text-xs text-gray-500 mb-3">{n.date}</div>
        <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6">{n.title}</h1>
        <p className="text-lg text-gray-400 leading-relaxed mb-4">{n.summary}</p>
        <PrintButton className="mb-10" />
        {n.sections.map((s) => (
          <section key={s.h} className="mb-9">
            <h2 className="text-xl font-bold text-white mb-3">{s.h}</h2>
            {s.p.map((t) => (
              <p key={t} className="text-gray-300 leading-relaxed mb-3">{t}</p>
            ))}
          </section>
        ))}
        {project && (
          <p className="mt-10 mb-8 print:hidden">
            <Link href={project.caseStudy || '/#projects'} className="text-cyan-400 hover:underline">
              {project.caseStudy ? `Read the ${project.title} case study` : `See the ${project.title} project`} →
            </Link>
          </p>
        )}
        <div className="glass-card p-6 text-center print:hidden">
          <p className="text-gray-300 mb-4">Questions or a different take? I would like to hear it.</p>
          <a href={`mailto:${PERSONAL_INFO.email}`} className="btn-primary text-sm !px-6 !py-3">Email me</a>
        </div>
      </div>
    </article>
  );
}
