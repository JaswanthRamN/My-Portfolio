import Link from 'next/link';
import { NOTES } from '@/data/notes';

export const metadata = {
  title: 'Notes | Jaswanth Ram Nagabhyrava',
  description: 'Short notes on data quality, simulation and reporting, written from the findings in my own projects.',
  alternates: { canonical: '/notes' },
};

export default function Notes() {
  return (
    <section className="section-padding pt-32 md:pt-36">
      <div className="container-custom max-w-3xl">
        <Link href="/" className="flex w-fit items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors mb-8">
          <span aria-hidden="true">←</span> Back to portfolio
        </Link>
        <div><span className="section-label">Notes</span></div>
        <h1 className="section-title !text-left mt-2">
          How I <span className="gradient-text">think</span> about data
        </h1>
        <p className="text-lg text-gray-400 leading-relaxed mb-12">
          Short notes written from the findings in my own projects. All figures come from synthetic data.
        </p>
        <ul className="space-y-5">
          {NOTES.map((n) => (
            <li key={n.slug}>
              <Link href={`/notes/${n.slug}`} className="block glass-card p-6 group">
                <div className="text-xs text-gray-500 mb-2">{n.date}</div>
                <h2 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">{n.title}</h2>
                <p className="text-sm text-gray-400 leading-relaxed">{n.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
