import data from '@/data/mitigation.json';

// Fig. 1: every dot is one simulated run (30 per response). Server-rendered SVG, no JS.
const X0 = 24, X1 = 536, MIN = 80, MAX = 100;
const x = (v) => X0 + ((v - MIN) / (MAX - MIN)) * (X1 - X0);
const ROW = 48, TOP = 38;

function colorFor(p) {
  if (p.includes('no disruption')) return 'rgb(var(--dark-300))';
  if (p === 'Disruption, no action') return 'rgb(var(--cyan-500))';
  return 'rgb(var(--c-amber))';
}

export default function HeroFigure() {
  const H = TOP + data.length * ROW + 24;
  return (
    <figure className="m-0">
      <svg viewBox={`0 0 560 ${H}`} role="img" className="w-full h-auto"
        aria-label="Order fill rate for each of 30 simulated runs, for seven responses to a supplier shutdown. No action averages 85 percent. Safety stock plus a backup supplier recovers most of the loss.">
        {[80, 85, 90, 95, 100].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={TOP - 10} y2={H - 22} stroke="rgb(var(--dark-700))" strokeDasharray="2 4" />
            <text x={x(t)} y={H - 6} textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fill="rgb(var(--dark-300))">{t}%</text>
          </g>
        ))}
        {data.map((d, i) => {
          const y = TOP + i * ROW + 22;
          const c = colorFor(d.policy);
          return (
            <g key={d.policy}>
              <text x={X0} y={y - 18} fontSize="14" fontFamily="var(--font-mono)" fill="rgb(var(--dark-200))">{d.policy}</text>
              <text x={X1} y={y - 18} textAnchor="end" fontSize="14" fontFamily="var(--font-mono)" fill="rgb(var(--dark-200))">{d.fill}%</text>
              <line x1={x(d.fillMin)} x2={x(d.fillMax)} y1={y} y2={y} stroke={c} strokeOpacity="0.35" strokeWidth="1" />
              {d.fills.map((f, k) => (
                <circle key={k} cx={x(f)} cy={y + ((k * 7) % 5 - 2) * 2.4} r="2.6" fill={c} fillOpacity="0.55" />
              ))}
              <line x1={x(d.fill)} x2={x(d.fill)} y1={y - 9} y2={y + 9} stroke={c} strokeWidth="2" />
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-3 font-mono text-xs text-gray-500 max-w-[62ch] leading-relaxed">
        <span className="text-cyan-500">Fig. 1</span> Order fill rate across 30 simulated runs per response (one dot per run, bar = average).
        A key supplier shuts down for 20 days during a demand spike. Synthetic data.
      </figcaption>
    </figure>
  );
}
