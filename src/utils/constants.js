// Personal Information
export const PERSONAL_INFO = {
  name: 'Jaswanth Ram Nagabhyrava',
  title: 'Data Analyst',
  location: 'Baltimore, MD',
  email: 'jrnagabhy@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jaswanth-ram-nagabhyrava-0740151b3/',
  github: 'https://github.com/JaswanthRamN',
};

export const SITE_URL = 'https://jaswanth-ram-nagabhyrava.vercel.app';

// Availability badge in the hero (set open: false to hide it)
export const AVAILABILITY = { open: true, text: 'Open to Data Analyst roles' };

// Hero Section
export const HERO = {
  headline: 'Turning data into decisions that drive business outcomes',
  subheadline: 'Data Analyst with 4+ years in sales, operations and supply chain analytics. I connect CRM and ERP data, automate reporting, and build the dashboards teams use to decide.',
  impactStats: [
    { value: '45%', label: 'reduction in manual reporting time · at work' },
    { value: '500K+', label: 'records processed monthly · at work' },
    { value: '6+', label: 'production dashboards deployed · at work' },
  ],
};

// Featured Projects
export const PROJECTS = [
  {
    id: 'supply-chain-digital-twin',
    title: 'Supply Chain Digital Twin',
    tagline: 'Simulating disruptions across a multi-warehouse network before they happen',
    context: 'Operations teams need to see how supplier shutdowns, demand spikes, and transfer delays ripple through inventory and fill rates before committing to a response.',
    approach: 'Built a deterministic simulation of 3 warehouses, 30 SKUs, and 5 suppliers with run-scoped KPI tables in PostgreSQL, a FastAPI service, and a Streamlit Operations Control Tower for baseline-vs-scenario comparison.',
    impact: [
      'Seven disruption types, from supplier shutdowns to warehouse closures and inventory loss, compared against preserved baseline runs',
      'Live US National Weather Service alerts for illustrative sites can be turned into disruption scenarios',
      'Control Tower with fill-rate trends, SKU stockout heatmaps, supplier performance, and low-stock alerts',
      'Immutable simulation run history with recovery-time analysis, tested in CI',
    ],
    findings: ['Orders filled on time fell from 99% to 85% (average of 30 runs) when a key supplier shut down during a demand spike','Total cost nearly tripled ($34K → $94K), driven almost entirely by shortage cost','Fill rate returned to the baseline in a median of 10 days (29 of 30 runs recovered)','Across 30 simulated runs, extra safety stock plus a backup supplier lifted disrupted fill rate from 85% to 92%'],
    metrics: { 'fill rate': '99% → 85%', 'total cost': '≈ 3×' },
    stack: ['Python', 'PostgreSQL', 'FastAPI', 'Streamlit', 'Docker'],
    github: 'https://github.com/JaswanthRamN/Supply-Chain-Digital-Twin',
    demo: 'https://jaswanth-supply-chain-twin.streamlit.app',
    caseStudy: '/case-studies/supply-chain-digital-twin',
    highlights: ['Scenario analysis', 'Operations KPIs', 'Control tower dashboard'],
  },
  {
    id: 'automotive-ops',
    title: 'Automotive Sales & Service Operations Analytics',
    tagline: 'A dealership analytics platform from raw data to executive Power BI report',
    context: 'Multi-branch dealerships need one trusted view of vehicle sales, inventory, and service performance instead of disconnected spreadsheets.',
    approach: 'Modeled eight related synthetic datasets into a PostgreSQL star schema, orchestrated a quality-gated Airflow ETL, exposed read-only FastAPI endpoints, and built a three-page Power BI report.',
    impact: [
      'Star schema with 6 dimensions and 3 fact tables, constraints, and indexes',
      'Retryable Airflow DAG with data-quality gates and 14 API routes',
      'Executive, Sales & Inventory, and Service & Customer pages with vehicle/model drill-through',
    ],
    findings: ['SUVs drive 46% of vehicle sales revenue; the top 3 body types drive 87%','62% of cars in stock have sat unsold for more than 90 days','Only 42% of repair orders finish by the promised time, while service revenue grew from $3.9M to $8.6M'],
    metrics: { 'aged 90+ days': '62%', 'repairs on time': '42%' },
    caseStudy: '/case-studies/automotive-ops',
    limits: 'This is a dealership model built from eight synthetic datasets, not a real dealership. It shows how I model, orchestrate and report on this kind of data. The figures are not benchmarks for any real business.',
    stack: ['Python', 'PostgreSQL', 'Airflow', 'FastAPI', 'Power BI', 'DAX'],
    github: 'https://github.com/JaswanthRamN/Automotive-Sales-and-Service-Operations-Analytics-Platform',
    highlights: ['Dimensional modeling', 'ETL orchestration', 'BI reporting'],
  },
  {
    id: 'support-sla',
    title: 'Customer Support Performance & SLA Compliance',
    tagline: 'Governed support metrics that don’t double-count or distort',
    context: 'Support leaders track SLA risk, backlog, and CSAT, but one-to-many assignment records and unresolved tickets easily inflate counts and skew averages.',
    approach: 'Designed grain-safe SQL views with explicit denominators on synthetic ticket data, reconciled results independently in Python and SQL, and served them through FastAPI and Django REST with Airflow orchestration and a Power BI model.',
    impact: [
      'Response and resolution SLA compliance measured on explicitly eligible populations',
      'Backlog aging, overdue, and approaching-deadline views for operational risk',
      'Reassignment, reopen, and CSAT analysis kept descriptive, without causal claims',
    ],
    findings: ['The team replies on time (80%) far more often than it resolves on time (54%)','95% of open tickets (1,082 of 1,136) are already past their deadline','Average resolution (40.6 h) is more than twice the median (18.3 h): a long tail of slow tickets drives the problem'],
    metrics: { 'response SLA met': '80%', 'resolution SLA met': '54%' },
    caseStudy: '/case-studies/support-sla',
    related: { href: '/notes/support-metrics-inflate', label: 'Read: Three ways support metrics get inflated' },
    limits: 'Ticket data is synthetic. Reassignment, reopen and CSAT analysis is descriptive: it shows patterns, not causes. The figures are not benchmarks for any real support team.',
    stack: ['SQL', 'Python', 'PostgreSQL', 'Airflow', 'FastAPI', 'Power BI'],
    github: 'https://github.com/JaswanthRamN/Customer-Support-Performance-and-SLA-Compliance-Analytics-System',
    highlights: ['Metric governance', 'SLA analytics', 'Reconciliation'],
  },
  {
    id: 'sales-performance',
    title: 'Sales Performance & Revenue Analytics Dashboard',
    tagline: 'Revenue, product, region, and customer-lifecycle insight in one report',
    context: 'Retail leadership needs a consistent view of revenue drivers, customer retention, and churn across products and regions.',
    approach: 'Built a Python pipeline for synthetic retail data (quality assessment, cleaning, SQLite load), wrote SQL for revenue and customer-lifecycle analysis, and delivered a five-page Power BI project.',
    impact: [
      'Executive, Customer, Retention & Churn, Product, and Regional report pages',
      'Repeatable rebuild of every analytical asset from the command line',
      'Business requirements, data dictionary, and leadership presentation outline',
    ],
    findings: ['Gross profit grew twice as fast as revenue (+3.2% vs. +1.6%) at a 44% margin','41.5% of customers did not return within 90 days, so retention is the biggest lever','Electronics and Home make up about 70% of revenue; Online is the largest channel at 46%'],
    metrics: { 'profit growth': '+3.2%', '90-day churn': '41.5%' },
    stack: ['Python', 'Pandas', 'SQLite', 'SQL', 'Power BI', 'DAX'],
    github: 'https://github.com/JaswanthRamN/Sales-Performance-Revenue-Analytics-Dashboard',
    highlights: ['Revenue analytics', 'Churn analysis', 'Executive reporting'],
  },
  {
    id: 'data-quality',
    title: 'Data Quality Validation Framework',
    tagline: 'Catching bad data before it reaches a dashboard',
    context: 'Analytics teams need a repeatable way to validate incoming datasets and flag anomalies instead of discovering issues after reports ship.',
    approach: 'Built a FastAPI service with JWT authentication and role-based access that ingests CSV, JSON, Parquet, and Excel files and runs Z-score, IQR, and custom-rule validation, with Redis caching and a JavaScript frontend.',
    impact: [
      'Multiple validation methods with anomaly detection and data reconciliation',
      'Per-user dataset ownership and validation history with role-based access',
      'Structured logging and audit trail for authentication events',
    ],
    metrics: { formats: 'CSV · JSON · Parquet · Excel', methods: 'Z-score · IQR · rules' },
    stack: ['Python', 'FastAPI', 'Redis', 'JWT', 'JavaScript'],
    github: 'https://github.com/JaswanthRamN/Data_Quality_Validation_Framework_backend',
    highlights: ['Data validation', 'Anomaly detection', 'API design'],
  },
  {
    id: 'baltimore-crime',
    title: 'Baltimore Crime Analysis',
    tagline: 'Finding when and where 911 crime calls cluster',
    context: 'Public safety teams need to understand when incidents peak to plan patrol coverage and emergency response.',
    approach: 'Profiled the Baltimore 911 call dataset in Python and Pandas (types, unique values, missing rates), then analyzed crime trends by year, month and day of week.',
    impact: [
      'Built interactive Plotly bar, line and stacked-bar charts with annotations to explain each trend',
      'Separated numeric, categorical and temporal attributes to structure the analysis',
      'Surfaced yearly, seasonal and weekday patterns relevant to staffing and response planning',
    ],
    metrics: { data: 'Baltimore 911 call records', views: 'Year · Month · Weekday' },
    stack: ['Python', 'Pandas', 'Plotly', 'EDA'],
    github: 'https://github.com/JaswanthRamN/Baltimore-Crime-Analysis',
    highlights: ['Data profiling', 'Temporal trend analysis', 'Interactive visualization'],
  },
  {
    id: 'f1-prediction',
    title: 'Formula 1 Lap Time Prediction',
    tagline: 'Forecasting race performance with telemetry and engineered features',
    context: 'Motorsport teams rely on historical telemetry to forecast lap times and inform strategy during sessions.',
    approach: 'Built a Random Forest regressor on 2025-season FastF1 telemetry with engineered features such as tire compound, track conditions and driver history. Reached R² 0.897 and MAE 0.423 s.',
    impact: [
      'Compared drivers and sessions side by side from the same pipeline',
      'Engineered telemetry features that explain most of the lap-time variance',
      'Generated visualizations of predicted vs. actual lap times for session review',
    ],
    metrics: { 'model fit (R²)': '0.897', 'avg error (MAE)': '0.42 s' },
    stack: ['Python', 'scikit-learn', 'FastF1 API', 'Feature Engineering'],
    github: 'https://github.com/JaswanthRamN/Predicting-F1-Lap-Times-using-FastF1-and-Machine-Learning-2025-Season',
    highlights: ['Regression modeling', 'Telemetry analysis', 'Model evaluation'],
  },
  {
    id: 'behavior-prediction',
    title: 'Off-Task Behavior Prediction',
    tagline: 'Predicting classroom disengagement with machine learning',
    context: 'Educators need early signals of off-task behavior to intervene before learning suffers.',
    approach: 'Cleaned and explored a 27,731-row, 22-column classroom behavior dataset, then trained and compared Random Forest, Gradient Boosting and SVM classifiers.',
    impact: [
      'Used EDA (heatmaps, scatter, box and bar plots) to find the factors linked to off-task behavior',
      'Evaluated models on accuracy, precision, recall and F1-score',
      'Turned the findings into recommendations for educators and administrators',
    ],
    metrics: { scale: '27,731 records', models: 'RF · GBM · SVM' },
    stack: ['Python', 'scikit-learn', 'Pandas', 'EDA'],
    github: 'https://github.com/JaswanthRamN/Off-task-Behavior-in-the-classrooms',
    highlights: ['Classification models', 'Exploratory analysis', 'Model comparison'],
  },
];

// Skills organized by analytics workflow
export const SKILLS = {
  'Data Analysis & Reporting': [
    'SQL (Advanced)',
    'Python (pandas, numpy)',
    'Power BI',
    'Tableau',
    'Advanced Excel',
    'KPI Development',
  ],
  'Business Systems': [
    'Salesforce (CRM)',
    'NetSuite (ERP)',
    'CRM & ERP Data Integration',
    'Stakeholder Reporting',
  ],
  'Data Engineering': [
    'ETL/ELT Pipelines',
    'dbt',
    'Apache Airflow',
    'Data Quality Checks',
    'Workflow Automation',
  ],
  'Databases & Platforms': [
    'Snowflake',
    'Redshift',
    'PostgreSQL',
    'SQL Server',
    'MySQL',
    'AWS (S3, Lambda)',
  ],
  'Statistical Methods': [
    'Time Series Analysis',
    'Regression',
    'Forecasting',
    'Hypothesis Testing',
    'A/B Testing',
  ],
  'Machine Learning': [
    'Random Forest',
    'Gradient Boosting',
    'SVM',
    'Model Evaluation',
    'Feature Engineering',
  ],
};


// Professional Experience (without company-specific metrics that need tailoring)
export const EXPERIENCE = [
  {
    role: 'Data Analyst',
    organization: 'Rishi Inc',
    location: 'Baltimore, MD',
    period: 'Mar 2024 – Present',
    metrics: [
      { value: '45%', label: 'less manual reporting time' },
      { value: '500K+', label: 'records processed monthly' },
      { value: '6+', label: 'production dashboards deployed' },
    ],
    responsibilities: [
      'Build SQL, Python and dbt pipelines that bring Salesforce CRM and NetSuite ERP data together into one reporting layer',
      'Build and maintain Power BI and Tableau dashboards used by stakeholders, from requirements and data validation through scheduled refresh',
      'Set up automated data-quality monitoring so data issues are caught before they reach a dashboard',
      'Deliver ad-hoc analyses and stakeholder-ready insights for cost optimization and performance initiatives',
    ],
  },
  {
    role: 'Data Analyst',
    organization: 'Pioneer Auto World Pvt Ltd',
    location: 'Guntur, India',
    period: 'Aug 2021 – Dec 2022',
    responsibilities: [
      'Built SQL and Excel pipelines consolidating sales, service, and inventory records across multiple branches',
      'Developed Tableau dashboards tracking technician efficiency, service throughput, and inventory turnover',
      'Applied time-series forecasting for demand planning, improving inventory and staffing accuracy',
      'Automated monthly reporting using SQL and Excel macros, reducing preparation time significantly',
      'Delivered analytics-driven procurement insights contributing to measurable cost savings',
    ],
  },
  {
    role: 'Data Analyst Intern',
    organization: 'Pioneer Auto World Pvt Ltd',
    location: 'Guntur, India',
    period: 'Jun 2020 – Jul 2021',
    responsibilities: [
      'Cleaned and validated multi-branch datasets using Excel, Google Sheets, and SQL to support operational reporting',
      'Built pivot-table dashboards and tracking models to monitor performance and identify bottlenecks',
      'Supported demand and preventive maintenance analysis to improve service completion rates',
    ],
  },
];

// Education
export const EDUCATION = [
  {
    degree: 'Master of Science in Information Systems',
    institution: 'University of Maryland, Baltimore County (UMBC)',
    location: 'Baltimore, MD',
    period: 'Jan 2023 – Dec 2024 · STEM-designated',
  },
  {
    degree: 'Bachelor of Technology in Automobile Engineering',
    institution: 'Hindustan Institute of Technology and Science',
    location: 'Chennai, India',
  },
];

// Site Metadata
export const SITE_NAME = 'Jaswanth Ram Nagabhyrava';
export const SITE_DESCRIPTION = 'Data Analyst turning business data into dashboards and decisions: SQL, Python, Power BI, supply chain analytics.';
