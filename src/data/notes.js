// Short notes written from the findings in my own projects (synthetic data).
export const NOTES = [
  {
    slug: 'support-metrics-inflate',
    title: 'Three ways support metrics get inflated',
    date: 'December 2026',
    summary: 'Duplicated rows, the wrong denominator and the average. What I watched for in the support SLA project.',
    project: 'support-sla',
    sections: [
      {
        h: 'Duplicated rows',
        p: [
          'A ticket can have several assignment records, one for each time it changed hands. Join tickets to assignments carelessly and every reassigned ticket is counted more than once. Backlog looks bigger, and so does everything else.',
          'The fix is to decide the grain of each view up front, one row per ticket here, and build the SQL so it cannot drift from it. I wrote the support project as grain-safe views for this reason.',
        ],
      },
      {
        h: 'The wrong denominator',
        p: [
          'An SLA rate only means something against the tickets that could have met or missed it. A ticket with no reply yet should not count as a miss on response time, and an open ticket should not be mixed into resolution rates.',
          'In the project, response and resolution compliance are each measured on an explicitly defined eligible population. That is how the team could reply on time 80% of the time and still resolve on time only 54% of the time, and both numbers could be trusted.',
        ],
      },
      {
        h: 'The average',
        p: [
          'Average resolution time was 40.6 hours. The median was 18.3 hours. A long tail of slow tickets drags the mean up, so the average alone suggests every ticket is slow when most are not.',
          'I report both, and I look at the tail directly. It is where the problem lives: 95% of open tickets (1,082 of 1,136) were already past their deadline.',
        ],
      },
      {
        h: 'Check it twice',
        p: [
          'I reconciled the results independently in Python and in SQL. When two routes to the same number agree, I trust it much more.',
          'All of this uses synthetic ticket data. The habits are the point, not the exact numbers.',
        ],
      },
    ],
  },
  {
    slug: 'why-30-simulations',
    title: 'Why I run a simulation 30 times, not once',
    date: 'December 2026',
    summary: 'In the supply chain study, one run can point the wrong way. Thirty runs show how much the answer moves.',
    project: 'supply-chain-digital-twin',
    sections: [
      {
        h: 'One run is one story',
        p: [
          'The animation on my profile shows a single run (seed 42). It is good for seeing how a disruption unfolds. It is not good for deciding which fix to pay for.',
        ],
      },
      {
        h: 'The ranges overlap',
        p: [
          'With a key supplier shut down and no action, fill rate averaged 85.0% across 30 runs, but individual runs ranged from 83.7% to 86.3%. Doubling safety stock averaged 86.7%, with runs from 85.9% to 87.6%.',
          'Those ranges overlap. Pick one run of each and you could easily see doubling safety stock look no better, or even worse. Only the average over many runs shows the real, small gain.',
        ],
      },
      {
        h: 'Same seeds, fair comparison',
        p: [
          'The simulation is deterministic: the same seed gives the same run. So every policy faces the same 30 sets of conditions, and the differences between policies are not luck of the draw.',
          'Safety stock and a backup supplier together lifted the average to 91.7%, and that gap is wide enough to trust. You can see all seven policies in the explorer on my portfolio. Synthetic data, one scenario.',
        ],
      },
    ],
  },
  {
    slug: 'retention-before-revenue',
    title: 'Profit grew twice as fast as revenue. I would still look at retention first.',
    date: 'December 2026',
    summary: 'A note on the sales analytics project: a healthy margin can hide a leaky customer base.',
    project: 'sales-performance',
    sections: [
      {
        h: 'The good news',
        p: [
          'In the sales project, gross profit grew 3.2% while revenue grew 1.6%, at a 44% margin. The business is getting more profitable per sale.',
        ],
      },
      {
        h: 'The catch',
        p: [
          '41.5% of customers did not return within 90 days. A margin that keeps improving makes that easy to overlook, because the top line still looks fine.',
          'Winning a returning customer is usually cheaper than finding a new one, so a gap this size is the biggest lever in the report. I would put the retention page in front of leadership first.',
        ],
      },
      {
        h: 'Where the revenue sits',
        p: [
          'Electronics and Home make up about 70% of revenue, and Online is the largest channel at 46%. Any retention effort should start there, because that is where most customers are.',
          'This is a synthetic retail dataset. I use it to practise framing a finding as a decision, not to claim these figures for any real business.',
        ],
      },
    ],
  },
];
