export type CanvasSurface = 'cream' | 'space';
export type ProjectCategory = 'all' | 'data' | 'ml' | 'maths';
export type OrbitPillarId = 'data' | 'ml' | 'maths' | 'ai';

export const PROFILE_LINKS = {
  email: 'shrutijain3477.sj@gmail.com',
  github: 'https://github.com/shrutijain-placeholder',
  linkedin: 'https://linkedin.com/in/shrutijain-placeholder',
  resumePdf: '/Shruti_Jain_Resume.pdf',
};

export interface CoreFocusSkill {
  id: string;
  label: string;
  filter: ProjectCategory;
  matchKeyword: string;
}

export const CORE_FOCUS_SKILLS: CoreFocusSkill[] = [
  { id: 'python', label: 'Python', filter: 'all', matchKeyword: 'python' },
  { id: 'sql-dbt', label: 'SQL & dbt', filter: 'data', matchKeyword: 'dbt' },
  { id: 'ml', label: 'Machine Learning', filter: 'ml', matchKeyword: 'ml' },
  { id: 'stats', label: 'Experimentation (P < 0.05)', filter: 'maths', matchKeyword: 'cuped' },
  { id: 'llm', label: 'LLM Evaluation', filter: 'ml', matchKeyword: 'rag' },
];

export const STARTER_QUESTIONS = [
  'What data pipelines have you built?',
  'Tell me about your churn uplift ML model',
  'How do you cut A/B test runtime?',
  'Show me Shruti’s education timeline',
];

export interface OrbitQuestionNode {
  id: OrbitPillarId;
  shortLabel: string;
  question: string;
  pillarTitle: string;
  angleDeg: number;
  headlineMetric: string;
  answer: string;
  linkedFilter?: ProjectCategory;
  linkedSectionId: string;
  linkLabel: string;
}

// Evenly spaced 90° apart on a single rotating ring
export const HERO_ORBIT_NODES: OrbitQuestionNode[] = [
  {
    id: 'data',
    shortLabel: 'Data',
    question: 'What data pipelines have you built?',
    pillarTitle: 'Data Engineering & Warehousing',
    angleDeg: -45,
    headlineMetric: '1.2M+ rows / day · 99.95% SLA',
    answer:
      'I design idempotent ELT pipelines using Python, SQL, dbt, and Airflow—consolidating 14 raw event streams into a Snowflake star schema that cut warehouse compute by 34%.',
    linkedFilter: 'data',
    linkedSectionId: 'projects',
    linkLabel: 'Filter Data projects',
  },
  {
    id: 'ml',
    shortLabel: 'ML',
    question: 'Tell me about your ML projects',
    pillarTitle: 'Applied Machine Learning',
    angleDeg: 45,
    headlineMetric: '+11.4% retention lift',
    answer:
      'I focus on practical ML that survives production: calibrated churn uplift models, ranking pipelines, and automated drift checks wired straight into CI.',
    linkedFilter: 'ml',
    linkedSectionId: 'projects',
    linkLabel: 'Filter ML projects',
  },
  {
    id: 'maths',
    shortLabel: 'Maths',
    question: 'How do you apply maths & statistics?',
    pillarTitle: 'Mathematics & Statistical Modeling',
    angleDeg: 135,
    headlineMetric: 'P < 0.05 · 60+ experiments',
    answer:
      'From probability and linear algebra to power analysis and CUPED variance reduction, I ground every experiment in rigorous math so teams act on signal instead of noise.',
    linkedFilter: 'maths',
    linkedSectionId: 'projects',
    linkLabel: 'Filter Maths projects',
  },
  {
    id: 'ai',
    shortLabel: 'AI',
    question: 'What is your experience with AI & LLMs?',
    pillarTitle: 'LLM Evaluation & Retrieval',
    angleDeg: 225,
    headlineMetric: '-62% hallucination rate',
    answer:
      'I build retrieval-augmented systems with structured citation checks and automated eval harnesses—pairing fast embedding search with deterministic guardrails.',
    linkedFilter: 'ml',
    linkedSectionId: 'how-it-works',
    linkLabel: 'See how this site works',
  },
];

export const NOW_ITEMS = [
  { label: 'Learning', value: 'Causal uplift modeling & sequential testing' },
  { label: 'Building', value: 'Lightweight RAG evaluation harness in Python' },
  { label: 'Reading', value: 'Designing Data-Intensive Applications' },
];

export interface ImpactVizDatum {
  label: string;
  before: number;
  after: number;
  unit: string;
  betterDirection: 'lower' | 'higher';
  summaryNote: string;
  deltaText: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  year: string;
  summary: string;
  metric: string;
  metricNumber: number;
  metricPrefix: string;
  metricSuffix: string;
  metricDecimals?: number;
  stack: string[];
  problem: string;
  approach: string;
  outcome: string;
  featured: boolean;
  visualType: 'pipeline' | 'forecast' | 'experiment' | 'embeddings' | 'anomaly' | 'cohort';
  keywords: string[];
  repoUrl: string;
  demoUrl: string;
  impactViz: ImpactVizDatum[];
}

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'event-lakehouse',
    title: 'Product Event Lakehouse',
    category: 'data',
    year: '2026',
    summary: 'Unified 14 disparate ingestion streams into versioned dbt models with automated freshness checks.',
    metric: '-34% warehouse compute',
    metricNumber: 34,
    metricPrefix: '-',
    metricSuffix: '% compute',
    stack: ['Python', 'SQL', 'dbt', 'Snowflake', 'Airflow'],
    problem: 'Analytics teams waited 18 hours for inconsistent product metrics across three billing and clickstream tables.',
    approach: 'Built incremental staging models, partitioned parquet ingestion, and Slack-routed schema contract tests.',
    outcome: 'Cut P95 dashboard refresh from 18 hours to 22 minutes while reducing monthly compute spend by 34%.',
    featured: true,
    visualType: 'pipeline',
    keywords: ['data', 'pipeline', 'dbt', 'sql', 'snowflake', 'airflow', 'warehouse', 'etl', 'elt', 'cost', 'python'],
    repoUrl: 'https://github.com/shrutijain-placeholder/event-lakehouse',
    demoUrl: 'https://shrutijain-placeholder.dev/projects/event-lakehouse',
    impactViz: [
      {
        label: 'Monthly Compute Cost',
        before: 100,
        after: 66,
        unit: 'index',
        betterDirection: 'lower',
        summaryNote: 'Normalized compute credits billed per month',
        deltaText: '-34%',
      },
      {
        label: 'P95 Refresh Latency',
        before: 18,
        after: 0.37,
        unit: 'hrs',
        betterDirection: 'lower',
        summaryNote: '18 hrs dropped to 22 minutes end-to-end',
        deltaText: '-98%',
      },
    ],
  },
  {
    id: 'churn-uplift',
    title: 'Subscription Churn & Uplift Ranker',
    category: 'ml',
    year: '2025',
    summary: 'Calibrated gradient-boosted model prioritizing retention outreach by incremental lift rather than raw risk.',
    metric: '+11.4% net retention',
    metricNumber: 11.4,
    metricPrefix: '+',
    metricSuffix: '% retention',
    metricDecimals: 1,
    stack: ['Python', 'LightGBM', 'scikit-learn', 'SHAP', 'FastAPI'],
    problem: 'Generic risk scoring wasted support incentives on users who would renew anyway or churn regardless.',
    approach: 'Trained a two-model T-learner uplift pipeline on 18 months of engagement cohorts with Platt calibration.',
    outcome: 'Improved renewal conversion by 11.4% in a 6-week holdout test across 42,000 active accounts.',
    featured: true,
    visualType: 'forecast',
    keywords: ['ml', 'machine learning', 'churn', 'lightgbm', 'uplift', 'retention', 'python', 'shap', 'fastapi'],
    repoUrl: 'https://github.com/shrutijain-placeholder/churn-uplift-ranker',
    demoUrl: 'https://shrutijain-placeholder.dev/projects/churn-uplift',
    impactViz: [
      {
        label: '6-Week Renewal Rate',
        before: 71.2,
        after: 82.6,
        unit: '%',
        betterDirection: 'higher',
        summaryNote: 'Holdout cohort across 42,000 active accounts',
        deltaText: '+11.4 pts',
      },
      {
        label: 'Incentive Spend Efficiency',
        before: 42,
        after: 79,
        unit: '%',
        betterDirection: 'higher',
        summaryNote: 'Share of outreach reaching persuadable users',
        deltaText: '+88%',
      },
    ],
  },
  {
    id: 'cuped-lab',
    title: 'Experimentation & CUPED Engine',
    category: 'maths',
    year: '2025',
    summary: 'Open-source Python notebook toolkit automating sample sizing, variance reduction, and sequential P < 0.05 checks.',
    metric: '2.1× faster test reads',
    metricNumber: 2.1,
    metricPrefix: '',
    metricSuffix: '× faster reads',
    metricDecimals: 1,
    stack: ['Python', 'SciPy', 'Statsmodels', 'Pandas'],
    problem: 'Product teams frequently peeked at A/B dashboards early, inflating false positive rates and stalling launches.',
    approach: 'Implemented pre-experiment covariate adjustment (CUPED) and O’Brien-Fleming alpha-spending boundaries.',
    outcome: 'Shortened median experiment duration by 52% while keeping Type I error strictly bounded below 0.05.',
    featured: true,
    visualType: 'experiment',
    keywords: ['maths', 'math', 'mathematics', 'probability', 'statistics', 'stats', 'p < 0.05', 'ab test', 'experiment', 'cuped', 'hypothesis', 'causal', 'python'],
    repoUrl: 'https://github.com/shrutijain-placeholder/cuped-lab',
    demoUrl: 'https://shrutijain-placeholder.dev/projects/cuped-lab',
    impactViz: [
      {
        label: 'Median Test Duration',
        before: 28,
        after: 13.4,
        unit: 'days',
        betterDirection: 'lower',
        summaryNote: 'Time to reach 80% statistical power at α = 0.05',
        deltaText: '-52%',
      },
      {
        label: 'Metric Variance',
        before: 100,
        after: 54,
        unit: 'index',
        betterDirection: 'lower',
        summaryNote: 'Pre-experiment covariate adjustment reduction',
        deltaText: '-46%',
      },
    ],
  },
  {
    id: 'rag-eval-suite',
    title: 'Grounded RAG Evaluation Suite',
    category: 'ml',
    year: '2026',
    summary: 'Automated regression harness measuring retrieval recall, citation fidelity, and answer faithfulness.',
    metric: '-62% hallucination rate',
    metricNumber: 62,
    metricPrefix: '-',
    metricSuffix: '% hallucinations',
    stack: ['Python', 'PyTorch', 'Vector Search', 'Eval Harness'],
    problem: 'Prompt and chunking tweaks silently degraded citation accuracy on complex technical documentation queries.',
    approach: 'Curated 250 golden Q&A pairs and added nightly hybrid BM25 + dense retrieval benchmarks in CI.',
    outcome: 'Reduced unsupported claims by 62% and kept end-to-end retrieval latency under 380ms P95.',
    featured: false,
    visualType: 'embeddings',
    keywords: ['ai', 'llm', 'rag', 'embeddings', 'evaluation', 'retrieval', 'hallucination', 'search', 'ml', 'python'],
    repoUrl: 'https://github.com/shrutijain-placeholder/rag-eval-suite',
    demoUrl: 'https://shrutijain-placeholder.dev/projects/rag-eval-suite',
    impactViz: [
      {
        label: 'Unsupported Claim Rate',
        before: 18.4,
        after: 7.0,
        unit: '%',
        betterDirection: 'lower',
        summaryNote: 'Measured on 250 golden Q&A benchmark pairs',
        deltaText: '-62%',
      },
      {
        label: 'Top-5 Retrieval Recall',
        before: 69,
        after: 93,
        unit: '%',
        betterDirection: 'higher',
        summaryNote: 'After switching to hybrid BM25 + dense rerank',
        deltaText: '+24 pts',
      },
    ],
  },
  {
    id: 'sensor-anomaly',
    title: 'Time-Series Anomaly Detector',
    category: 'maths',
    year: '2024',
    summary: 'Robust seasonal decomposition and isolation scoring flagging telemetry drift before customer impact.',
    metric: '94% precision on alerts',
    metricNumber: 94,
    metricPrefix: '',
    metricSuffix: '% precision',
    stack: ['Python', 'NumPy', 'Prophet', 'Grafana'],
    problem: 'Static threshold alerts generated over 120 noisy false alarms per week during expected seasonal peaks.',
    approach: 'Combined STL seasonal residuals with median absolute deviation bands tailored per metric cadence.',
    outcome: 'Cut false-positive pages by 78% while preserving 94% precision on genuine pipeline incidents.',
    featured: false,
    visualType: 'anomaly',
    keywords: ['maths', 'math', 'mathematics', 'anomaly', 'time series', 'drift', 'monitoring', 'telemetry', 'statistics', 'python'],
    repoUrl: 'https://github.com/shrutijain-placeholder/time-series-anomaly',
    demoUrl: 'https://shrutijain-placeholder.dev/projects/sensor-anomaly',
    impactViz: [
      {
        label: 'False Alarms / Week',
        before: 120,
        after: 26,
        unit: 'alerts',
        betterDirection: 'lower',
        summaryNote: 'Noisy pages eliminated across seasonal peaks',
        deltaText: '-78%',
      },
      {
        label: 'Alert Precision',
        before: 58,
        after: 94,
        unit: '%',
        betterDirection: 'higher',
        summaryNote: 'Verified true incidents flagged before SLA breach',
        deltaText: '+36 pts',
      },
    ],
  },
  {
    id: 'cohort-warehouse',
    title: 'Self-Serve Cohort Metrics Layer',
    category: 'data',
    year: '2024',
    summary: 'Semantic layer standardizing ARR, activation, and cohort retention definitions across finance and product.',
    metric: '140+ governed metrics',
    metricNumber: 140,
    metricPrefix: '',
    metricSuffix: '+ metrics',
    stack: ['SQL', 'dbt Semantic Layer', 'BigQuery', 'Looker'],
    problem: 'Weekly exec reviews routinely stalled over conflicting SQL definitions of active users and expansion ARR.',
    approach: 'Centralized business logic into tested YAML metric definitions with lineage graphs and data dictionaries.',
    outcome: 'Retired 38 redundant spreadsheet trackers and accelerated ad-hoc executive reporting by 3×.',
    featured: false,
    visualType: 'cohort',
    keywords: ['data', 'sql', 'metrics', 'cohort', 'retention', 'dbt', 'bigquery', 'analytics', 'warehouse'],
    repoUrl: 'https://github.com/shrutijain-placeholder/cohort-metrics-layer',
    demoUrl: 'https://shrutijain-placeholder.dev/projects/cohort-warehouse',
    impactViz: [
      {
        label: 'Governed Metrics',
        before: 24,
        after: 142,
        unit: 'defs',
        betterDirection: 'higher',
        summaryNote: 'Single source of truth synced to Looker & BI',
        deltaText: '5.9×',
      },
      {
        label: 'Ad-Hoc Report Turnaround',
        before: 48,
        after: 16,
        unit: 'hrs',
        betterDirection: 'lower',
        summaryNote: 'Retired 38 conflicting spreadsheet trackers',
        deltaText: '3× faster',
      },
    ],
  },
];

export interface EducationProgramme {
  id: string;
  shortLabel: string;
  title: string;
  institution: string;
  period: string;
  location: string;
  focus: string;
  highlights: string[];
  coursework: string[];
}

export const EDUCATION: EducationProgramme[] = [
  {
    id: 'beng',
    shortLabel: 'B.Eng',
    title: 'Bachelor of Engineering in Computer Systems',
    institution: 'McMaster University',
    period: '2018 – 2022',
    location: 'Hamilton, ON',
    focus: 'Foundations in algorithms, probability, databases, and distributed systems engineering.',
    highlights: [
      'Graduated with First-Class Honours in engineering design capstone.',
      'Teaching assistant for Data Structures & Discrete Mathematics.',
      'Built an embedded telemetry pipeline analyzing real-time lab sensor streams.',
    ],
    coursework: ['Algorithms & Complexity', 'Probability & Statistics', 'Database Systems', 'Distributed Computing'],
  },
  {
    id: 'data-diploma',
    shortLabel: 'Data diploma',
    title: 'Postgraduate Diploma in Data Analytics & Engineering',
    institution: 'Toronto Metropolitan University',
    period: '2022 – 2023',
    location: 'Toronto, ON',
    focus: 'Applied statistical inference, dimensional warehouse modeling, and reproducible ETL workflows.',
    highlights: [
      'Top capstone presentation on retail demand forecasting with hierarchical models.',
      'Designed an end-to-end dbt + SQL analytics layer over 4M public transit records.',
    ],
    coursework: ['Statistical Inference', 'Data Warehousing', 'Experimental Design', 'Cloud ETL Pipelines'],
  },
  {
    id: 'ai-diploma',
    shortLabel: 'AI diploma',
    title: 'Postgraduate Diploma in Artificial Intelligence',
    institution: 'Vector Institute Affiliated Program',
    period: '2024 – 2025',
    location: 'Toronto, ON',
    focus: 'Deep learning architectures, retrieval-augmented generation, model evaluation, and trustworthy AI.',
    highlights: [
      'Researched citation faithfulness scoring for domain-specific RAG pipelines.',
      'Shipped a benchmark suite comparing hybrid BM25 + dense vector rerankers.',
      'Focused on bridging rigorous statistical testing with modern LLM deployment.',
    ],
    coursework: ['Natural Language Processing', 'LLM Evaluation & Safety', 'Applied Deep Learning', 'MLOps Systems'],
  },
];

export interface ExperienceRole {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  impact: string[];
  stack: string[];
  featured: boolean;
}

export const EXPERIENCE: ExperienceRole[] = [
  {
    id: 'role-1',
    period: '2024 – Present',
    role: 'Data & AI Engineer',
    company: 'Northstar Analytics',
    location: 'Toronto · Hybrid',
    summary: 'Leading production ML pipelines, experimentation tooling, and grounded RAG evaluation workflows.',
    impact: [
      'Architected a dbt + Snowflake lakehouse powering 140+ executive and product metrics at 99.95% SLA.',
      'Reduced unsupported LLM responses by 62% by adding automated citation checks in CI/CD.',
    ],
    stack: ['Python', 'SQL', 'dbt', 'PyTorch', 'Snowflake'],
    featured: true,
  },
  {
    id: 'role-2',
    period: '2022 – 2024',
    role: 'Machine Learning Analyst',
    company: 'Harbor Health Tech',
    location: 'Toronto · Remote',
    summary: 'Owned churn forecasting, statistical A/B test readouts, and automated telemetry anomaly detection.',
    impact: [
      'Built an uplift retention model increasing 6-week renewal conversion by 11.4% across 42k accounts.',
      'Standardized CUPED variance reduction across 60+ product experiments, halving test duration.',
    ],
    stack: ['Python', 'LightGBM', 'SciPy', 'Airflow', 'BigQuery'],
    featured: true,
  },
  {
    id: 'role-3',
    period: '2021 – 2022',
    role: 'Data Engineering Intern',
    company: 'Gridline Systems',
    location: 'Waterloo · Hybrid',
    summary: 'Maintained streaming ETL jobs, data quality alerts, and analytical SQL dashboards for ops teams.',
    impact: [
      'Migrated 18 legacy cron scripts into modular Airflow DAGs with automated retry and lineage docs.',
    ],
    stack: ['Python', 'Airflow', 'PostgreSQL', 'Looker'],
    featured: false,
  },
];

export interface ArchitectureStage {
  id: 'content' | 'site' | 'search-index' | 'assistant';
  step: string;
  label: string;
  shortDesc: string;
  detail: string;
  technicalNote: string;
}

export const ARCHITECTURE_STAGES: ArchitectureStage[] = [
  {
    id: 'content',
    step: '01',
    label: 'Content',
    shortDesc: 'Structured JSON/TS entries',
    detail:
      'Every project case study, education diploma, work experience role, and blog note lives in one typed portfolio schema so the site and assistant share a single source of truth.',
    technicalNote: '6 projects · 3 diplomas · 3 roles · 4 blog posts',
  },
  {
    id: 'site',
    step: '02',
    label: 'Site',
    shortDesc: 'React views & orbit state',
    detail:
      'The homepage renders the same structured records across filters, the orbital education timeline, expandable history lists, and modal readers with zero duplicated copy.',
    technicalNote: 'Single state tree with cross-section filter linking',
  },
  {
    id: 'search-index',
    step: '03',
    label: 'Search index',
    shortDesc: 'Weighted keyword lookup',
    detail:
      'At runtime, all portfolio sections are flattened into searchable records scored across titles, tags, stack names, metrics, and summaries—directly mirroring how Ask Shruti retrieves evidence.',
    technicalNote: 'Zero-latency client-side inverted token matching',
  },
  {
    id: 'assistant',
    step: '04',
    label: 'Assistant',
    shortDesc: 'Ask Shruti orbit interface',
    detail:
      'When you click an orbiting node or type a custom question, Ask Shruti queries the search index, surfaces the strongest matching record, and links directly to that section on the page.',
    technicalNote: 'Deterministic answers grounded in indexed portfolio data',
  },
];

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  body: string[];
  featured: boolean;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'cuped-explained',
    title: 'Why CUPED Cuts Your A/B Test Runtime in Half Without Cheating',
    category: 'Statistics',
    date: 'Nov 2026',
    readTime: '5 min read',
    excerpt: 'A visual intuition for pre-experiment covariate adjustment and why reducing variance beats peeking early.',
    body: [
      'Most teams try to speed up experiments by shrinking the sample size or checking dashboards daily until P dips below 0.05. Both inflate false positives and erode trust in your experimentation program.',
      'CUPED (Controlled-experiment Using Pre-Experiment Data) solves this cleanly by subtracting out predictable user variation using metrics observed before randomization—such as last month’s session count or spend.',
      'In practice, pairing CUPED with a disciplined sequential stopping boundary reduced our median test cycle by 52% while keeping stakeholders aligned on real, durable lift.',
    ],
    featured: true,
  },
  {
    id: 'eval-first-rag',
    title: 'Evaluation-First RAG: Measuring Citations Before Prompt Tuning',
    category: 'AI Systems',
    date: 'Sep 2026',
    readTime: '6 min read',
    excerpt: 'How a 250-question golden dataset saved us from silent retrieval regressions across embedding upgrades.',
    body: [
      'When a retrieval-augmented app starts hallucinating, teams often rewrite the system prompt first. Nine times out of ten, the real culprit is chunk boundary drift or missing recall in the top-k passages.',
      'By separating retrieval recall from answer faithfulness in nightly CI runs, you can tell immediately whether a drop came from your vector index or the generator itself.',
      'Even a compact 250-row regression set catches far more quality drops than hours of manual spot-checking.',
    ],
    featured: true,
  },
  {
    id: 'dbt-contracts',
    title: 'Shipping Calm Data Warehouses With Schema Contracts',
    category: 'Data',
    date: 'Jul 2026',
    readTime: '4 min read',
    excerpt: 'Three lightweight dbt checks that eliminated Monday morning dashboard breakages.',
    body: [
      'Data pipelines rarely fail loudly—they silently rename an enum, drop a timezone offset, or duplicate join keys until an executive notices a revenue dip.',
      'Adding explicit primary-key uniqueness, accepted-value contracts, and upstream freshness thresholds turns silent regressions into fast, actionable pull-request failures.',
    ],
    featured: true,
  },
  {
    id: 'uplift-vs-churn',
    title: 'Stop Calling Everyone Who Might Churn: Uplift Modeling in Plain English',
    category: 'ML',
    date: 'Apr 2026',
    readTime: '5 min read',
    excerpt: 'Why high churn probability is the wrong target for retention incentives—and how to frame incremental lift.',
    body: [
      'Predicting who will cancel is only half the story. Sending discounts to sure-thing renewals burns margin, while messaging lost causes creates fatigue.',
      'Uplift modeling isolates the persuadable middle—measuring the change in retention probability caused by your intervention so outreach budgets compound.',
    ],
    featured: false,
  },
];

export interface SearchDocument {
  id: string;
  sourceType: 'Project' | 'Education' | 'Experience' | 'Blog';
  title: string;
  text: string;
  summary: string;
  metric?: string;
  sectionId: string;
  filterCategory?: ProjectCategory;
}

export const SEARCH_INDEX: SearchDocument[] = [
  ...PROJECTS.map((p) => ({
    id: p.id,
    sourceType: 'Project' as const,
    title: p.title,
    text: `${p.title} ${p.category} ${p.summary} ${p.stack.join(' ')} ${p.problem} ${p.approach} ${p.outcome} ${p.keywords.join(' ')}`.toLowerCase(),
    summary: `${p.summary} ${p.outcome}`,
    metric: p.metric,
    sectionId: 'projects',
    filterCategory: p.category,
  })),
  ...EDUCATION.map((e) => ({
    id: e.id,
    sourceType: 'Education' as const,
    title: `${e.shortLabel} — ${e.title}`,
    text: `${e.shortLabel} ${e.title} ${e.institution} ${e.focus} ${e.highlights.join(' ')} ${e.coursework.join(' ')}`.toLowerCase(),
    summary: `${e.institution} (${e.period}): ${e.focus}`,
    sectionId: 'education',
  })),
  ...EXPERIENCE.map((r) => ({
    id: r.id,
    sourceType: 'Experience' as const,
    title: `${r.role} at ${r.company}`,
    text: `${r.role} ${r.company} ${r.summary} ${r.impact.join(' ')} ${r.stack.join(' ')}`.toLowerCase(),
    summary: `${r.period} · ${r.summary} ${r.impact[0]}`,
    sectionId: 'experience',
  })),
  ...BLOG_POSTS.map((b) => ({
    id: b.id,
    sourceType: 'Blog' as const,
    title: b.title,
    text: `${b.title} ${b.category} ${b.excerpt} ${b.body.join(' ')}`.toLowerCase(),
    summary: b.excerpt,
    sectionId: 'blog',
  })),
];

export interface AssistantReply {
  question: string;
  answer: string;
  sourceLabel: string;
  metric?: string;
  sectionId: string;
  filterCategory?: ProjectCategory;
  linkLabel: string;
}

export function queryPortfolioIndex(rawQuery: string): AssistantReply {
  const cleaned = rawQuery.trim();
  const tokens = cleaned
    .toLowerCase()
    .replace(/[^a-z0-9\s.<]/g, ' ')
    .split(/\s+/)
    .filter(
      (t) =>
        t.length >= 2 &&
        ![
          'the',
          'and',
          'you',
          'your',
          'are',
          'for',
          'with',
          'about',
          'what',
          'how',
          'tell',
          'have',
          'this',
          'that',
          'show',
        ].includes(t)
    );

  const lower = cleaned.toLowerCase();
  if (lower.includes('resume') || lower.includes('résumé') || lower.includes('cv')) {
    return {
      question: cleaned,
      answer:
        'You can open or download Shruti’s PDF résumé right from the "View résumé" button in the hero intro or contact section. It highlights her B.Eng, Data and AI diplomas, and recent Data & AI engineering roles.',
      sourceLabel: 'Résumé · Overview',
      sectionId: 'contact',
      linkLabel: 'Jump to contact & résumé',
    };
  }
  if (lower.includes('contact') || lower.includes('email') || lower.includes('hire')) {
    return {
      question: cleaned,
      answer:
        'Shruti is currently open to Data & AI engineering roles (Toronto or remote). You can copy her email address or send a direct note through the Contact section form at the bottom of the page.',
      sourceLabel: 'Contact · Availability',
      sectionId: 'contact',
      linkLabel: 'Open contact section',
    };
  }
  if (
    lower.includes('education') ||
    lower.includes('degree') ||
    lower.includes('diploma') ||
    lower.includes('school')
  ) {
    return {
      question: cleaned,
      answer:
        'Shruti completed a B.Eng in Computer Systems (McMaster), a Postgraduate Diploma in Data Analytics & Engineering, and a Postgraduate Diploma in Artificial Intelligence focused on LLM evaluation and RAG.',
      sourceLabel: 'Education · 3 Programmes',
      sectionId: 'education',
      linkLabel: 'Jump to education section',
    };
  }

  let bestDoc: SearchDocument | null = null;
  let bestScore = 0;

  for (const doc of SEARCH_INDEX) {
    let score = 0;
    for (const token of tokens) {
      if (doc.title.toLowerCase().includes(token)) score += 3;
      if (doc.text.includes(token)) score += 1.5;
    }
    if (score > bestScore) {
      bestScore = score;
      bestDoc = doc;
    }
  }

  if (!bestDoc || bestScore < 1.5) {
    return {
      question: cleaned,
      answer:
        'I searched the portfolio index for that topic but didn’t find a close match. Try asking about data pipelines, churn uplift ML, CUPED experiments, LLM RAG evaluations, education, or Shruti’s résumé.',
      sourceLabel: `Search index · ${SEARCH_INDEX.length} records scanned`,
      sectionId: 'projects',
      filterCategory: 'all',
      linkLabel: 'Browse all projects',
    };
  }

  return {
    question: cleaned,
    answer: bestDoc.summary,
    sourceLabel: `${bestDoc.sourceType} · ${bestDoc.title}`,
    metric: bestDoc.metric,
    sectionId: bestDoc.sectionId,
    filterCategory: bestDoc.filterCategory,
    linkLabel: `Jump to ${bestDoc.sourceType.toLowerCase()} section`,
  };
}
