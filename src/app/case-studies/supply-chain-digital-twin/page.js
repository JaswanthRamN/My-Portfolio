import Link from 'next/link';
import { PROJECTS, PERSONAL_INFO } from '@/utils/constants';
import data from '@/data/mitigation.json';

const project = PROJECTS.find((p) => p.id === 'supply-chain-digital-twin');

export const metadata = {
  title: 'Case study: Supply Chain Digital Twin | Jaswanth Ram Nagabhyrava',
  description:
    'How a supplier shutdown during a demand spike changes fill rate, cost and recovery time, and which response works best. A simulation case study across 7 policies and 30 runs each.',
  alternates: { canonical: '/case-studies/supply-chain-digital-twin' },
};

const money = (n) => `$${Math.round(n / 1000)}K`;
const num = (n) => n.toLocaleString('en-US');
const get = (name) => data.find((d) => d.policy === name);

const base = get('Baseline (no disruption)');
const none = get('Disruption, no action');
const ss2 = get('Safety stock x2');
const ss3 = get('Safety stock x3');
const backup = get('Backup supplier');
const both = get('Safety stock x2 + backup');

const STEPS = [
  ['1', 'Simulate', 'A deterministic simulation of 3 warehouses, 30 SKUs and 5 suppliers. Same seed in, same run out, so every comparison is fair.'],
  ['2', 'Store', 'Every run writes run-scoped KPI tables to PostgreSQL. Runs are immutable, so a baseline is never overwritten by a scenario.'],
  ['3', 'Serve', 'A FastAPI service exposes the runs and KPIs. Tests run in CI.'],
  ['4', 'Explore', 'A Streamlit Operations Control Tower compares baseline and scenario: fill-rate trends, SKU stockout heatmaps, supplier performance, low-stock alerts.'],
];

const TAKEAWAYS = [
  `A key supplier shutdown during a demand spike cut fill rate from ${base.fill}% to ${none.fill}% and nearly tripled cost (${money(base.cost)} to ${money(none.cost)}), almost all of it shortage cost. Fill rate returned to baseline in a median of ${none.recMedian} days; ${none.recovered} of ${none.runs} runs recovered.`,
  `Safety stock and a backup supplier each help, and together they help most: fill rate ${none.fill}% to ${both.fill}%, cost ${money(none.cost)} to ${money(both.cost)}, median recovery ${none.recMedian} to ${both.recMedian} days.`,
  `A backup supplier alone lifts fill rate (${backup.fill}%) but costs more than doing nothing (${money(backup.cost)} vs ${money(none.cost)}). Tripling safety stock is the cheapest disruption response (${money(ss3.cost)}) but recovers less fill rate (${ss3.fill}%). The right choice depends on how much a missed order costs.`,
];

export default function CaseStudy() {
  return (
    <article className="section-padding pt-32 md:pt-36">
      <div className="container-custom max-w-4xl">
        <Link href="/#projects" className="flex w-fit items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors mb-8">
          <span aria-hidden="true">←</span> Back to projects
        </Link>

        <div><span className="section-label">Case study</span></div>
        <h1 className="section-title !text-left mt-2">
          Supply Chain <span className="gradient-text">Digital Twin</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-8">{project.tagline}.</p>

        <div className="flex flex-wrap gap-3 mb-6">
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm !px-5 !py-2.5">
            Try the live demo
          </a>
          <Link href="/#explore" className="text-sm px-5 py-2.5 rounded-lg border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/10 transition-colors">
            Open the explorer
          </Link>
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-sm px-5 py-2.5 rounded-lg border border-dark-700/60 text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors">
            Code on GitHub
          </a>
        </div>
        <div className="flex flex-wrap gap-2 mb-14">
          {project.stack.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-3">The question</h2>
          <p className="text-gray-400 leading-relaxed">{project.context}</p>
          <p className="text-gray-400 leading-relaxed mt-3">
            So I built a model of the network and asked: if a key supplier shuts down for 20 days during a demand spike, how bad does it get, how long does recovery take, and which response is worth paying for?
          </p>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5">How it works</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {STEPS.map(([n, t, d]) => (
              <li key={n} className="glass-card p-5">
                <div className="text-[11px] font-bold tracking-[0.3em] uppercase text-cyan-400 mb-2">Step {n}</div>
                <h3 className="text-lg font-bold text-white mb-1">{t}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
          <p className="text-sm text-gray-500 mt-4">
            The simulator handles seven disruption types, from supplier shutdowns to warehouse closures and inventory loss. Live US National Weather Service alerts for illustrative sites can also be turned into scenarios.
          </p>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-3">The study</h2>
          <p className="text-gray-400 leading-relaxed mb-6">
            One scenario, seven policies, 30 simulated runs each (different random seeds). Numbers below are averages across the 30 runs. Synthetic data.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {[
              ['Fill rate', `${base.fill}% → ${none.fill}%`, 'baseline vs disruption, no action'],
              ['Total cost', `${money(base.cost)} → ${money(none.cost)}`, 'over the 60-day run'],
              ['Recovery', `${none.recMedian} days`, `median; ${none.recovered} of ${none.runs} runs recovered`],
            ].map(([l, v, n]) => (
              <div key={l} className="glass-card p-5">
                <div className="text-[11px] uppercase tracking-wider text-gray-500 mb-1">{l}</div>
                <div className="text-2xl font-bold gradient-text-static tabular-nums">{v}</div>
                <div className="text-xs text-gray-500 mt-1">{n}</div>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto rounded-xl border border-dark-700/40">
            <table className="w-full text-sm text-left">
              <caption className="sr-only">Results for each policy, averaged over 30 runs</caption>
              <thead>
                <tr className="text-[11px] uppercase tracking-wider text-gray-500 border-b border-dark-700/40">
                  <th scope="col" className="px-4 py-3 font-semibold">Policy</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-right">Fill rate</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-right">Cost</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-right">Units short</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-right">Median days to recover</th>
                </tr>
              </thead>
              <tbody>
                {data.map((d) => (
                  <tr key={d.policy} className="border-b border-dark-700/20 last:border-0 text-gray-300">
                    <th scope="row" className="px-4 py-3 font-medium">{d.policy}</th>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {d.fill}% <span className="text-gray-500 text-xs">({d.fillMin}–{d.fillMax})</span>
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">{money(d.cost)}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{num(d.stockout)}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{d.recMedian ?? 'n/a'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            Fill rate shows the average with the lowest and highest of the 30 runs in brackets.{' '}
            <a
              href="https://github.com/JaswanthRamN/Supply-Chain-Digital-Twin/blob/main/docs/mitigation_study.csv"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline"
            >
              Raw data in the repo ↗
            </a>
          </p>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-4">What the results say</h2>
          <ul className="space-y-4">
            {TAKEAWAYS.map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-cyan-400/70 flex-shrink-0" />
                <span className="text-gray-300 leading-relaxed">{t}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-3">What this does not show</h2>
          <p className="text-gray-400 leading-relaxed">
            This is a simulation on synthetic data, with one disruption scenario. It shows how the model behaves and how I would compare responses, not what would happen in a real network. A real study would use actual demand, lead times and shortage costs.
          </p>
        </section>

        <div className="glass-card p-6 text-center">
          <p className="text-gray-300 mb-4">Want to talk about this project, or something like it?</p>
          <a href={`mailto:${PERSONAL_INFO.email}`} className="btn-primary text-sm !px-6 !py-3">Email me</a>
        </div>
      </div>
    </article>
  );
}
