import Link from 'next/link';

const STEPS = [
  {
    title: 'Ask what decision the work is for',
    body: 'Before I open the data I write down who will act on the result and what they would do differently.',
    example: { href: '/case-studies/supply-chain-digital-twin', label: 'Supply chain: which response should an ops team pick when a supplier shuts down?' },
  },
  {
    title: 'Check the data before trusting it',
    body: 'Duplicates, wrong keys and missing days get found first, with checks I can re-run whenever the data refreshes.',
    example: { href: '/notes/support-metrics-inflate', label: 'Support SLA: three ways the same metric gets inflated' },
  },
  {
    title: 'Define each metric once',
    body: 'One definition, one place it lives, so two dashboards never disagree about the same number.',
    example: { href: '/case-studies/support-sla', label: 'Support SLA: governed metrics that do not double-count' },
  },
  {
    title: 'Test the answer more than once',
    body: 'A single run or a single month can point the wrong way. I repeat the analysis and report the spread, not only the average.',
    example: { href: '/notes/why-30-simulations', label: 'Why I run a simulation 30 times, not once' },
  },
  {
    title: 'Say what it cannot show',
    body: 'Every case study ends with its limits, such as synthetic data, so nobody over-reads it.',
    example: { href: '/case-studies/automotive-ops', label: 'Automotive analytics: scope and limits' },
  },
];

export default function HowIWork() {
  return (
    <section id="process" className="section-padding relative">
      <div className="container-custom">
        <div className="mb-12">
          <span className="section-label">How I work</span>
          <h2 className="section-title">How I work through an analysis</h2>
          <p className="section-subtitle">Five habits I follow on every project, each with a real example from this site.</p>
        </div>
        <ol className="grid gap-4 md:grid-cols-2">
          {STEPS.map((s, i) => (
            <li key={s.title} className="cell flex gap-4">
              <span className="font-mono text-sm text-gray-500 pt-1 tabular-nums">{i + 1}</span>
              <div>
                <h3 className="text-xl text-white">{s.title}</h3>
                <p className="mt-2 text-gray-400 text-[0.95rem] max-w-[52ch]">{s.body}</p>
                <Link href={s.example.href} className="mt-3 inline-block text-sm text-cyan-400 hover:underline underline-offset-4">
                  {s.example.label}
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
