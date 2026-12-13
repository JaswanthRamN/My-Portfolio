'use client';

import { useState } from 'react';
import { AnimatedSection, AnimatedItem } from './AnimatedSection';
import data from '@/data/mitigation.json';

const REPO_CSV =
  'https://github.com/JaswanthRamN/Supply-Chain-Digital-Twin/blob/main/docs/mitigation_study.csv';

const money = (n) => `$${Math.round(n / 1000)}K`;
const num = (n) => n.toLocaleString('en-US');

const baseline = data.find((d) => d.policy === 'Baseline (no disruption)');
const noAction = data.find((d) => d.policy === 'Disruption, no action');
const scale = (v) => ((v - 80) / (100 - 80)) * 100; // chart runs 80%..100%

function Delta({ value, goodWhenDown, fmt }) {
  if (value === 0) return null;
  const good = goodWhenDown ? value < 0 : value > 0;
  return (
    <span className="text-xs font-medium" style={{ color: `rgb(var(${good ? '--c-good' : '--c-warn'}))` }}>
      {value > 0 ? '+' : '−'}
      {fmt(Math.abs(value))} vs no action
    </span>
  );
}

export default function PolicyExplorer() {
  const [selected, setSelected] = useState('Safety stock x2 + backup');
  const cur = data.find((d) => d.policy === selected);
  const isDisruptionRun = cur.policy !== baseline.policy && !cur.policy.includes('no disruption');

  const tiles = [
    {
      label: 'Fill rate (30-run avg)',
      value: `${cur.fill}%`,
      delta: isDisruptionRun ? <Delta value={+(cur.fill - noAction.fill).toFixed(1)} fmt={(v) => `${v} pts`} /> : null,
    },
    {
      label: 'Total cost (60 days)',
      value: money(cur.cost),
      delta: isDisruptionRun ? <Delta value={cur.cost - noAction.cost} goodWhenDown fmt={money} /> : null,
    },
    {
      label: 'Units short',
      value: num(cur.stockout),
      delta: isDisruptionRun ? <Delta value={cur.stockout - noAction.stockout} goodWhenDown fmt={num} /> : null,
    },
    {
      label: 'Days to recover (median)',
      value: cur.recMedian == null ? 'n/a' : `${cur.recMedian}`,
      delta: cur.recMedian == null ? null : <span className="text-xs text-gray-500">{cur.recovered} of {cur.runs} runs recovered</span>,
    },
  ];

  return (
    <section id="explore" className="section-padding relative overflow-hidden">
      <div className="container-custom relative z-10">
        <AnimatedSection className="text-center mb-14">
          <AnimatedItem>
            <span className="section-label">Try it</span>
          </AnimatedItem>
          <AnimatedItem>
            <h2 className="section-title">
              Which fix works <span className="gradient-text">best?</span>
            </h2>
          </AnimatedItem>
          <AnimatedItem>
            <p className="section-subtitle mx-auto">
              Results from my supply chain simulation: a key supplier shuts down for 20 days during a demand spike.
              Pick a response and see how it changes fill rate, cost and recovery. 30 simulated runs per option, synthetic data.
            </p>
          </AnimatedItem>
        </AnimatedSection>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2" role="radiogroup" aria-label="Choose a policy">
            <div className="flex flex-wrap lg:flex-col gap-2">
              {data.map((d) => (
                <button
                  key={d.policy}
                  role="radio"
                  aria-checked={selected === d.policy}
                  onClick={() => setSelected(d.policy)}
                  className={`text-left px-4 py-2.5 rounded-xl border text-sm transition-all ${
                    selected === d.policy
                      ? 'border-cyan-500/50 bg-cyan-500/10 text-white'
                      : 'border-dark-700/50 text-gray-400 hover:text-white hover:border-cyan-500/30'
                  }`}
                >
                  {d.policy}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 glass-card p-6">
            <div className="grid grid-cols-2 gap-4 mb-6">
              {tiles.map((t) => (
                <div key={t.label}>
                  <div className="text-[11px] uppercase tracking-wider text-gray-500 mb-1">{t.label}</div>
                  <div className="text-3xl font-bold gradient-text-static tabular-nums">{t.value}</div>
                  <div className="min-h-[1.1rem]">{t.delta}</div>
                </div>
              ))}
            </div>

            <div className="text-[11px] uppercase tracking-wider text-gray-500 mb-2">
              Fill rate by policy (bar = average, line = range across 30 runs)
            </div>
            <div className="space-y-1.5" aria-hidden="true">
              {data.map((d) => (
                <div key={d.policy} className="flex items-center gap-2">
                  <span className={`w-36 shrink-0 text-[11px] truncate ${selected === d.policy ? 'text-white' : 'text-gray-500'}`}>
                    {d.policy.replace(', no disruption', ' (calm)').replace('Disruption, no action', 'No action')}
                  </span>
                  <div className="relative flex-1 h-3 rounded bg-dark-800/60">
                    <div
                      className={`absolute inset-y-0 left-0 rounded transition-all ${selected === d.policy ? 'bg-cyan-500' : 'bg-cyan-500/30'}`}
                      style={{ width: `${scale(d.fill)}%` }}
                    />
                    <div
                      className="absolute top-1/2 h-[2px] bg-white/70 -translate-y-1/2"
                      style={{ left: `${scale(d.fillMin)}%`, width: `${scale(d.fillMax) - scale(d.fillMin)}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-[11px] tabular-nums text-gray-400">{d.fill}%</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-gray-500">
              Scale starts at 80%. Takeaway: safety stock and a backup supplier each help; together they lifted fill rate from {noAction.fill}% to {data.find((d) => d.policy === 'Safety stock x2 + backup').fill}%.{' '}
              <a href={REPO_CSV} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                Raw data in the repo ↗
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
