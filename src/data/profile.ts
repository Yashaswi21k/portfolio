import {
  Activity,
  BarChart3,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  Database,
  Gauge,
  LineChart,
  Network,
  Radar,
  ShieldAlert,
  Sparkles,
  Target,
  TerminalSquare,
} from 'lucide-react';

export const profile = {
  name: 'Yashaswi',
  title: 'Data Analyst | Analytics Engineer | AI Data Analyst',
  target: 'MNC-ready analytics command specialist',
  location: 'Global enterprise hiring pipeline',
  mission:
    'Transform noisy business systems into monitored, trusted, executive-ready intelligence with SQL, Python, BI, data modeling, and AI-assisted automation.',
  stats: [
    { label: 'Systems Mapped', value: '42', pulse: 'stable' },
    { label: 'Insight Latency', value: '1.8s', pulse: 'fast' },
    { label: 'Data Quality', value: '99.2%', pulse: 'verified' },
    { label: 'Agent Uptime', value: '24/7', pulse: 'autonomous' },
  ],
};

export const alerts = [
  { severity: 'critical', title: 'Revenue variance spike', detail: 'Agent routed SQL drilldown to KPI console', time: '00:04' },
  { severity: 'watch', title: 'Churn cohort drift', detail: 'Python model flagged segment behavior shift', time: '00:11' },
  { severity: 'stable', title: 'Dashboard SLA normal', detail: 'BI layer refreshed and executive-ready', time: '00:19' },
  { severity: 'watch', title: 'Warehouse freshness lag', detail: 'Analytics engineer path suggests dbt test coverage', time: '00:28' },
];

export const operations = [
  { label: 'Revenue Grid', status: 'critical', value: 'Variance +12.4%', owner: 'Anomaly Sentinel' },
  { label: 'Customer Mesh', status: 'watch', value: '3 cohorts drifting', owner: 'Forecast Pilot' },
  { label: 'BI Layer', status: 'stable', value: '18 dashboards green', owner: 'Narrative Synth' },
  { label: 'Metric Store', status: 'stable', value: '96 tests passing', owner: 'SQL Navigator' },
  { label: 'AI Briefing', status: 'watch', value: '5 summaries queued', owner: 'Narrative Synth' },
];

export const skills = [
  {
    title: 'Core Analyst Stack',
    icon: Database,
    level: 94,
    items: ['SQL joins, CTEs, windows', 'Excel modeling', 'EDA', 'data cleaning', 'Power BI / Tableau'],
  },
  {
    title: 'Business Intelligence',
    icon: BarChart3,
    level: 91,
    items: ['KPI design', 'dashboard UX', 'stakeholder briefs', 'metric governance', 'executive reporting'],
  },
  {
    title: 'Python + Statistics',
    icon: LineChart,
    level: 86,
    items: ['pandas', 'forecasting', 'hypothesis tests', 'segmentation', 'anomaly detection'],
  },
  {
    title: 'Analytics Engineering',
    icon: Network,
    level: 82,
    items: ['warehouse modeling', 'data quality tests', 'APIs', 'cloud basics', 'semantic layers'],
  },
  {
    title: 'AI Analyst Systems',
    icon: Bot,
    level: 88,
    items: ['LLM workflows', 'auto summaries', 'agent routing', 'RCA prompts', 'report generation'],
  },
  {
    title: 'MNC Readiness',
    icon: BriefcaseBusiness,
    level: 90,
    items: ['ownership', 'documentation', 'ethics', 'interview stories', 'cross-functional communication'],
  },
];

export const projects = [
  {
    title: 'Sales Intelligence Dashboard',
    objective: 'Turn regional sales noise into a single executive revenue cockpit.',
    businessValue: 'Identifies revenue leakage, product winners, weak territories, and quota risk.',
    tools: ['SQL', 'Power BI', 'Excel', 'DAX'],
    dataset: 'Orders, customers, products, territories',
    metrics: ['Revenue growth', 'margin', 'conversion', 'quota attainment'],
    deliverable: 'Interactive executive dashboard with drilldown alerts',
  },
  {
    title: 'Customer Churn Analysis',
    objective: 'Detect accounts likely to leave and explain the drivers behind retention risk.',
    businessValue: 'Prioritizes save campaigns and reduces surprise churn.',
    tools: ['Python', 'pandas', 'scikit-learn', 'Tableau'],
    dataset: 'Subscriptions, tickets, usage events, billing',
    metrics: ['Churn probability', 'LTV risk', 'support friction', 'feature adoption'],
    deliverable: 'Segmented churn model with action playbook',
  },
  {
    title: 'Financial KPI Observability',
    objective: 'Monitor finance KPIs as if they were production infrastructure.',
    businessValue: 'Surfaces variance, delayed closes, and budget pressure before reviews.',
    tools: ['SQL', 'Python', 'Power Query', 'Power BI'],
    dataset: 'P&L, budgets, invoices, cost centers',
    metrics: ['Variance', 'burn rate', 'DSO', 'forecast accuracy'],
    deliverable: 'Finance command center with exception alerts',
  },
  {
    title: 'Supply Chain Anomaly Detection',
    objective: 'Find delivery, inventory, and vendor anomalies before they hit customers.',
    businessValue: 'Protects SLA, reduces stockout risk, and improves vendor accountability.',
    tools: ['Python', 'SQL', 'forecasting', 'dashboarding'],
    dataset: 'Shipments, inventory, suppliers, lead times',
    metrics: ['Delay risk', 'stock coverage', 'fulfillment SLA', 'vendor score'],
    deliverable: 'Anomaly feed and operational prioritization map',
  },
  {
    title: 'HR Attrition Analytics',
    objective: 'Explain workforce attrition patterns with responsible, privacy-aware analytics.',
    businessValue: 'Supports retention strategy and identifies manager/team-level interventions.',
    tools: ['SQL', 'Excel', 'Python', 'Power BI'],
    dataset: 'Employee lifecycle, surveys, performance, compensation bands',
    metrics: ['Attrition risk', 'engagement', 'tenure', 'promotion velocity'],
    deliverable: 'People analytics dashboard and ethical insight memo',
  },
  {
    title: 'AI Analytics Copilot',
    objective: 'Prototype an assistant that turns business questions into governed analysis briefs.',
    businessValue: 'Accelerates first-pass insight without bypassing analyst review.',
    tools: ['LLM prompts', 'Python', 'SQL', 'RAG concepts'],
    dataset: 'Metric glossary, dashboard notes, approved datasets',
    metrics: ['Answer quality', 'review time', 'source coverage', 'hallucination checks'],
    deliverable: 'Agent workflow for KPI summaries and root-cause drafts',
  },
];

export const agents = [
  { name: 'Anomaly Sentinel', icon: ShieldAlert, task: 'Watches KPI drift and variance spikes across financial, sales, and ops systems.' },
  { name: 'Narrative Synth', icon: BrainCircuit, task: 'Converts raw findings into recruiter, stakeholder, and executive-ready stories.' },
  { name: 'SQL Navigator', icon: TerminalSquare, task: 'Maps business questions to query paths, testable logic, and reusable metric definitions.' },
  { name: 'Forecast Pilot', icon: Radar, task: 'Runs trend scans, seasonal warnings, and risk bands before review meetings.' },
];

export const roadmap = [
  { phase: '01', title: 'Foundation', text: 'Master SQL, Excel, statistics, dashboarding, and business problem framing.' },
  { phase: '02', title: 'Portfolio Proof', text: 'Publish case studies with objectives, datasets, decisions, metrics, and measurable impact.' },
  { phase: '03', title: 'Enterprise Mode', text: 'Learn data quality, stakeholder rituals, documentation, cloud basics, and governance.' },
  { phase: '04', title: 'AI Advantage', text: 'Use LLMs for summaries, RCA drafts, metric glossaries, and analyst productivity workflows.' },
  { phase: '05', title: 'MNC Signal', text: 'Prepare crisp interview stories, STAR examples, project demos, and role-aligned resumes.' },
];

export const navSections = [
  { id: 'command', label: 'Command', icon: Gauge },
  { id: 'systems', label: 'Systems', icon: Activity },
  { id: 'projects', label: 'Missions', icon: Building2 },
  { id: 'agents', label: 'Agents', icon: Sparkles },
  { id: 'career', label: 'Career', icon: Target },
];
