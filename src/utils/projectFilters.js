import { PROJECTS } from '@/utils/constants';

const byStack = (keys) => PROJECTS.filter((p) => p.stack.some((s) => keys.includes(s))).map((p) => p.id);

// Preset chips above the project list
export const PRESET_FILTERS = [
  { key: 'all', label: 'All', ids: PROJECTS.map((p) => p.id) },
  { key: 'sql', label: 'SQL', ids: byStack(['SQL', 'PostgreSQL', 'SQLite']) },
  { key: 'powerbi', label: 'Power BI', ids: byStack(['Power BI']) },
  { key: 'pipelines', label: 'Pipelines & APIs', ids: byStack(['Airflow', 'FastAPI']) },
  { key: 'ml', label: 'Machine learning', ids: byStack(['scikit-learn']) },
  { key: 'supply', label: 'Supply chain', ids: ['supply-chain-digital-twin'] },
  { key: 'auto', label: 'Automotive', ids: ['automotive-ops', 'f1-prediction'] },
];

// Skills that are backed by a project on this site. Skills used only at work
// (Salesforce, NetSuite, Snowflake, Tableau and similar) are deliberately absent.
const SKILL_LINKS = {
  'SQL (Advanced)': byStack(['SQL', 'PostgreSQL', 'SQLite']),
  'Python (pandas, numpy)': byStack(['Python']),
  'Power BI': byStack(['Power BI']),
  PostgreSQL: byStack(['PostgreSQL']),
  'Apache Airflow': byStack(['Airflow']),
  'KPI Development': ['supply-chain-digital-twin', 'automotive-ops', 'support-sla', 'sales-performance'],
  'ETL/ELT Pipelines': ['automotive-ops', 'support-sla', 'sales-performance'],
  'Data Quality Checks': ['data-quality', 'automotive-ops'],
  'Workflow Automation': ['automotive-ops', 'support-sla'],
  Regression: ['f1-prediction'],
  'Random Forest': ['f1-prediction', 'behavior-prediction'],
  'Gradient Boosting': ['behavior-prediction'],
  SVM: ['behavior-prediction'],
  'Model Evaluation': ['f1-prediction', 'behavior-prediction'],
  'Feature Engineering': ['f1-prediction'],
};

export const skillProjectIds = (skill) => SKILL_LINKS[skill] || [];

export const FILTER_EVENT = 'portfolio:filter';

// Used by the Skills section: filter the project list and scroll to it.
export function showProjectsForSkill(skill) {
  const ids = skillProjectIds(skill);
  if (!ids.length) return;
  window.dispatchEvent(new CustomEvent(FILTER_EVENT, { detail: { key: `skill:${skill}`, label: skill, ids } }));
  const el = document.getElementById('project-filters');
  if (el) {
    const calm = document.documentElement.classList.contains('calm');
    window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 96, behavior: calm ? 'auto' : 'smooth' });
  }
}
