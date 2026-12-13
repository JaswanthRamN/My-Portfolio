import {
  PERSONAL_INFO,
  HERO,
  PROJECTS,
  SKILLS,
  EXPERIENCE,
  EDUCATION,
} from '@/utils/constants';
import { NOTES } from '@/data/notes';

// Rule-based answers built only from the portfolio's own data (no external AI service).

const mail = (q) =>
  `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Question from your portfolio')}&body=${encodeURIComponent(q || '')}`;

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9+#&.\s]/g, ' ').replace(/\s+/g, ' ').trim();
const has = (q, words) =>
  words.some((w) => {
    const t = w.trim().replace(/[.+#&]/g, '\\$&');
    return new RegExp(`\\b${t}${t.length <= 3 ? '\\b' : ''}`).test(q);
  });

const projectLinks = (p) => {
  const l = [{ label: 'GitHub repo', href: p.github }];
  if (p.caseStudy) l.unshift({ label: 'Case study', href: p.caseStudy });
  if (p.demo) l.unshift({ label: 'Live demo', href: p.demo });
  return l;
};

const projectAnswer = (p) => ({
  text: `${p.title}: ${p.tagline}.${p.findings ? '\n\nWhat I found (synthetic data):\n• ' + p.findings.join('\n• ') : ''}`,
  links: projectLinks(p),
  chips: ['Tell me more', 'How was it built?', 'Show me his projects'],
  ctx: { projectId: p.id },
});

const projectMore = (p) => ({
  text: `${p.title}\n\nThe problem: ${p.context}\n\nWhat I built:\n• ${p.impact.join('\n• ')}`,
  links: projectLinks(p),
  chips: ['How was it built?', 'Show me his projects'],
  ctx: { projectId: p.id },
});

const projectBuilt = (p) => ({
  text: `${p.title}\n\nHow it was built: ${p.approach}\n\nStack: ${p.stack.join(', ')}.`,
  links: projectLinks(p),
  chips: ['Tell me more', 'Show me his projects'],
  ctx: { projectId: p.id },
});

const shortName = (p) => p.title.replace(/ (&|and) .*$/, '').replace(/ Analytics.*$/, '');

const projectCards = (list) =>
  list.map((p) => ({ id: p.id, title: p.title, tagline: p.tagline, metric: Object.entries(p.metrics)[0].reverse().join(' ') }));

const PROJECT_KEYS = [
  { id: 'supply-chain-digital-twin', keys: ['supply chain', 'digital twin', 'twin', 'control tower', 'simulation', 'fill rate'] },
  { keys: ['automotive', 'dealership', 'dealer', 'car sales', 'repair'], match: 'Automotive' },
  { keys: ['support', 'sla', 'ticket', 'customer support'], match: 'Customer Support' },
  { keys: ['sales performance', 'revenue analytics', 'churn', 'power bi dashboard'], match: 'Sales Performance' },
  { keys: ['data quality', 'validation framework', 'z-score', 'iqr'], match: 'Data Quality' },
  { keys: ['crime', '911', 'baltimore crime'], match: 'Baltimore Crime' },
  { keys: ['f1', 'formula 1', 'lap time', 'formula one'], match: 'Formula 1' },
  { keys: ['off-task', 'off task', 'classroom', 'behavior'], match: 'Off-Task' },
];

function findProject(q) {
  for (const k of PROJECT_KEYS) {
    if (has(q, k.keys)) {
      return PROJECTS.find((p) => (k.id ? p.id === k.id : p.title.includes(k.match)));
    }
  }
  return null;
}

function findSkill(q) {
  const all = Object.values(SKILLS).flat();
  return all.find((s) => {
    const base = norm(s.replace(/\(.*?\)/g, ''));
    return base.length > 1 && new RegExp(`(^|\\s)${base.replace(/[+.]/g, '\\$&')}(\\s|$)`).test(q);
  });
}

export { shortName };

export const SUGGESTIONS = [
  'Why hire Jaswanth?',
  'Show me his projects',
  'What skills and tools?',
  'Work experience',
  'How can I contact him?',
];

export const GREETING = {
  text: `Hi! I'm an automated assistant for ${PERSONAL_INFO.name}'s portfolio. Ask me about his projects, skills, experience or how to reach him.`,
};

export function answer(input, ctx = {}, forceProjectId = null) {
  const raw = input.trim();
  const q = norm(raw);
  if (!q) return null;

  if (forceProjectId) {
    const fp = PROJECTS.find((p) => p.id === forceProjectId);
    if (fp) return projectAnswer(fp);
  }

  if (has(q, ['thank', 'thanks'])) return { text: 'You are welcome! Anything else you would like to know?' };
  if (/^(hi|hello|hey|hola|good (morning|afternoon|evening))\b/.test(q) && q.split(' ').length <= 4)
    return { text: 'Hello! What would you like to know about Jaswanth’s work?' };

  // Things the site does not state: do not guess, route to email.
  if (has(q, ['salary', 'compensation', 'pay ', 'visa', 'sponsor', 'work authorization', 'h1b', 'h-1b', 'opt', 'relocat', 'notice period', 'start date', 'age', 'married', 'resume', 'résumé', ' cv'])) {
    return {
      text: 'That is not something the portfolio states, so I will not guess. Jaswanth can answer it directly by email.',
      links: [{ label: 'Email Jaswanth', href: mail(raw) }],
    };
  }

  if (has(q, ['why hire', 'why should', 'why you', 'strength', 'stand out', 'good fit', 'what makes', 'unique', 'special', 'best at'])) {
    return {
      text:
        'The short version:\n' +
        '• 4+ years of full-time analytics work across sales, operations and supply chain.\n' +
        '• Connects CRM (Salesforce) and ERP (NetSuite) data, then automates the reporting on top of it.\n' +
        '• Builds end to end: SQL, Python and dbt pipelines, Power BI and Tableau dashboards, automated data-quality checks.\n' +
        '• Shows the work: a live supply chain simulation anyone can try, with findings from 30 runs per option.\n' +
        '• A B.Tech in Automobile Engineering plus an M.S. in Information Systems, which helps in automotive, manufacturing and supply chain analytics.',
      links: [{ label: 'Try the live demo', href: PROJECTS[0].demo }, { label: 'Case study', href: PROJECTS[0].caseStudy }],
      chips: ['Show me his projects', 'How can I contact him?'],
      ctx: { projectId: null },
    };
  }

  if (has(q, ['case study', 'case studies', 'deep dive', 'write up', 'writeup'])) {
    return {
      text: 'There are three case studies: the Supply Chain Digital Twin (all 7 policies compared), the Customer Support SLA project and the Automotive operations platform. Each has the question, what I found, how I built it, and what it does not show.',
      links: PROJECTS.filter((p) => p.caseStudy).map((p) => ({ label: shortName(p), href: p.caseStudy })),
      chips: ['Tell me about the supply chain project'],
      ctx: { projectId: null },
    };
  }

  if (has(q, ['summary', 'short on time', 'quick look', '30 second', 'tldr', 'tl;dr', 'overview'])) {
    return {
      text: 'Short on time? The 30-second summary has the role, three strongest projects, tools and contact on one page.',
      links: [{ label: '30-second summary', href: '/summary' }],
    };
  }

  if (has(q, ['notes', 'blog', 'article', 'writing', 'post', 'wrote'])) {
    return {
      text: 'I wrote a few short notes from my own project findings:\n' + NOTES.map((n) => `• ${n.title}`).join('\n'),
      links: [{ label: 'All notes', href: '/notes' }],
    };
  }

  // Follow-ups about the project we were just discussing
  const lastProject = ctx.projectId ? PROJECTS.find((p) => p.id === ctx.projectId) : null;
  if (lastProject && !findProject(q)) {
    if (has(q, ['more', 'detail', 'elaborate', 'go on', 'expand', 'problem', 'why']) && q.split(' ').length <= 6) return projectMore(lastProject);
    if (has(q, ['built', 'build', 'stack', 'technolog', 'how was', 'how did', 'made with']) && !has(q, ['skill'])) return projectBuilt(lastProject);
    if (has(q, ['found', 'finding', 'result', 'insight', 'learn'])) return projectAnswer(lastProject);
  }

  if (has(q, ['contact', 'email', 'reach', 'hire', 'hiring', 'available', 'availability', 'linkedin', 'github', 'talk', 'connect', 'interview'])) {
    return {
      text: `Jaswanth is open to opportunities. Best way to reach him is email (${PERSONAL_INFO.email}); LinkedIn and GitHub are below.`,
      links: [
        { label: 'Email', href: `mailto:${PERSONAL_INFO.email}` },
        { label: 'LinkedIn', href: PERSONAL_INFO.linkedin },
        { label: 'GitHub', href: PERSONAL_INFO.github },
      ],
    };
  }

  if (has(q, ['location', 'based', 'live in', 'located', 'city']) || /^where (is|does|do) (he|jaswanth)( live| work)?\??$/.test(q)) {
    return { text: `He is based in ${PERSONAL_INFO.location}.` };
  }

  const proj = findProject(q);
  if (proj) return projectAnswer(proj);

  if (has(q, ['project', 'portfolio', 'built', 'work sample', 'github repo', 'demo'])) {
    return {
      text:
        'Here are the four featured projects. Tap one to see what I found. There are also smaller ones (data quality framework, Baltimore crime analysis, F1 lap-time prediction, off-task behavior prediction). All project data is synthetic or public, not from an employer.',
      cards: projectCards(PROJECTS.slice(0, 4)),
      links: [{ label: 'Try the live demo', href: PROJECTS[0].demo }, { label: 'All repos', href: PERSONAL_INFO.github + '?tab=repositories' }],
      ctx: { projectId: null },
    };
  }

  if (has(q, ['education', 'degree', 'study', 'studied', 'university', 'umbc', 'school', 'master', 'm.s', 'b.tech', 'college'])) {
    return {
      text: EDUCATION.map((e) => `• ${e.degree}, ${e.institution}${e.period ? ' (' + e.period + ')' : ''}`).join('\n'),
    };
  }

  if (has(q, ['experience', 'job', 'career', 'employer', 'company', 'currently', 'current role', 'rishi', 'pioneer', 'years', 'worked'])) {
    return {
      text:
        'About 4+ years of full-time analytics experience:\n' +
        EXPERIENCE.map((e) => `• ${e.role}, ${e.organization} (${e.period})`).join('\n') +
        '\n\nAt his current role he builds SQL/Python/dbt pipelines that combine Salesforce CRM and NetSuite ERP data, plus Power BI and Tableau dashboards and automated data-quality monitoring.',
    };
  }

  const skill = findSkill(q);
  if (skill) {
    const cat = Object.entries(SKILLS).find(([, v]) => v.includes(skill))[0];
    return { text: `Yes, ${skill} is listed under “${cat}”. For examples, see the project cards or ask me about a specific project.` };
  }

  if (has(q, ['skill', 'tool', 'tech', 'stack', 'language', 'sql', 'python', 'power bi', 'tableau', 'excel', 'machine learning'])) {
    return {
      text: Object.entries(SKILLS).map(([k, v]) => `• ${k}: ${v.join(', ')}`).join('\n'),
    };
  }

  if (has(q, ['who', 'about', 'what does', 'what do you do', 'introduce', 'summary', 'tell me', 'role', 'jaswanth'])) {
    return {
      text: `${PERSONAL_INFO.name} is a ${PERSONAL_INFO.title} in ${PERSONAL_INFO.location}. ${HERO.subheadline}`,
      links: [{ label: 'LinkedIn', href: PERSONAL_INFO.linkedin }],
    };
  }

  return {
    text: 'I could not find that in the portfolio. You can ask about projects, skills, experience, education or contact details, or email Jaswanth your question directly.',
    links: [{ label: 'Email this question', href: mail(raw) }],
  };
}
