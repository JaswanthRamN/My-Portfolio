import { notFound } from 'next/navigation';
import { PROJECTS } from '@/utils/constants';
import ProjectCaseStudy from '@/components/ProjectCaseStudy';

export const dynamicParams = false;

const studies = () => PROJECTS.filter((p) => p.caseStudy && p.id !== 'supply-chain-digital-twin');

export function generateStaticParams() {
  return studies().map((p) => ({ slug: p.caseStudy.split('/').pop() }));
}

const find = (slug) => studies().find((p) => p.caseStudy.endsWith(`/${slug}`));

export function generateMetadata({ params }) {
  const p = find(params.slug);
  if (!p) return {};
  return {
    title: `Case study: ${p.title} | Jaswanth Ram Nagabhyrava`,
    description: `${p.tagline}. ${p.findings[0]}.`,
    alternates: { canonical: p.caseStudy },
  };
}

export default function Page({ params }) {
  const p = find(params.slug);
  if (!p) notFound();
  return <ProjectCaseStudy project={p} />;
}
