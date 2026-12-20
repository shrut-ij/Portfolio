export type ConceptId =
  | 'mode-toggle'
  | 'hypothesis'
  | 'orbiting-atom'
  | 'notebook-cell'
  | 'periodic-stickers';

export type CanvasSurface = 'cream' | 'space';

export interface SourceAsset {
  id: string;
  src: string;
  title: string;
  shortLabel: string;
  dimensions: string;
  aspectClass: string;
  motifs: string[];
  usedIn: string;
}

export const SOURCE_ASSETS: SourceAsset[] = [
  {
    id: 'avatar',
    src: '/assets/aistudio/a7f834f87e5b83ccc6037e2f83d5c74d_4a8da7c0.jpg',
    title: 'Illustrated Engineer Avatar & Tech Motifs',
    shortLabel: 'Avatar Illustration',
    dimensions: '735 × 1016',
    aspectClass: 'aspect-[3/4]',
    motifs: ['IT lanyard avatar', '10101 binary bubble', 'Blue-and-cream stripes', 'Floating code & cloud icons'],
    usedIn: 'Mode Toggle · Orbiting Atom · Binary Loader',
  },
  {
    id: 'heart',
    src: '/assets/aistudio/3c99eac9d5f63f4eac459239f5b831ee_2508b560.jpg',
    title: 'Scalloped P < 0.05 Statistical Heart',
    shortLabel: 'P < 0.05 Heart',
    dimensions: '736 × 736',
    aspectClass: 'aspect-square',
    motifs: ['Scalloped blush border', 'JetBrains-style P < 0.05', 'Experimentation humor'],
    usedIn: 'Hypothesis Card · Orbit Node · Sticker Tray',
  },
  {
    id: 'stickers',
    src: '/assets/aistudio/d6672769b61e1105c65175321ba38f8b_6297cd3e.jpg',
    title: 'Tech Girl Era Die-Cut Sticker Sheet',
    shortLabel: 'Sticker Sheet',
    dimensions: '736 × 1308',
    aspectClass: 'aspect-[9/16]',
    motifs: ['Pretty in Python', 'this Barbie is an Engineer', 'Pink Laptop', 'Girl Code Pixel Heart'],
    usedIn: 'Tech Girl Era Mode · Draggable Sticker Tray',
  },
  {
    id: 'planet',
    src: '/assets/aistudio/b3d88815dc8a690752d61c3c87e07ed2_f4ac6617.jpg',
    title: 'Disco Engineer Ringed Planet Emblem',
    shortLabel: 'Disco Planet',
    dimensions: '736 × 981',
    aspectClass: 'aspect-[3/4]',
    motifs: ['Disco mirror grid', 'Orbital ring typography', 'Four-point blush stars'],
    usedIn: 'Orbiting Atom Center · Draggable Sticker Tray',
  },
];

export interface StickerCropSpec {
  id: string;
  label: string;
  src: string;
  naturalW: number;
  naturalH: number;
  x: number;
  y: number;
  w: number;
  h: number;
  bgTone: string;
}

export const STICKER_CROPS: Record<string, StickerCropSpec> = {
  prettyPython: {
    id: 'prettyPython',
    label: 'Pretty in Python',
    src: '/assets/aistudio/d6672769b61e1105c65175321ba38f8b_6297cd3e.jpg',
    naturalW: 736,
    naturalH: 1308,
    x: 24,
    y: 26,
    w: 472,
    h: 186,
    bgTone: '#E5E7EB',
  },
  girlCodeHeart: {
    id: 'girlCodeHeart',
    label: 'Girl Code Pixel Heart',
    src: '/assets/aistudio/d6672769b61e1105c65175321ba38f8b_6297cd3e.jpg',
    naturalW: 736,
    naturalH: 1308,
    x: 28,
    y: 215,
    w: 310,
    h: 282,
    bgTone: '#E5E7EB',
  },
  pinkLaptop: {
    id: 'pinkLaptop',
    label: 'Pink Laptop',
    src: '/assets/aistudio/d6672769b61e1105c65175321ba38f8b_6297cd3e.jpg',
    naturalW: 736,
    naturalH: 1308,
    x: 406,
    y: 170,
    w: 322,
    h: 290,
    bgTone: '#E5E7EB',
  },
  techGirlEra: {
    id: 'techGirlEra',
    label: 'In My Tech Girl Era',
    src: '/assets/aistudio/d6672769b61e1105c65175321ba38f8b_6297cd3e.jpg',
    naturalW: 736,
    naturalH: 1308,
    x: 52,
    y: 568,
    w: 360,
    h: 324,
    bgTone: '#E5E7EB',
  },
  barbieEngineer: {
    id: 'barbieEngineer',
    label: 'This Barbie is an Engineer',
    src: '/assets/aistudio/d6672769b61e1105c65175321ba38f8b_6297cd3e.jpg',
    naturalW: 736,
    naturalH: 1308,
    x: 14,
    y: 896,
    w: 614,
    h: 368,
    bgTone: '#E5E7EB',
  },
  pValueHeart: {
    id: 'pValueHeart',
    label: 'P < 0.05 Heart',
    src: '/assets/aistudio/3c99eac9d5f63f4eac459239f5b831ee_2508b560.jpg',
    naturalW: 736,
    naturalH: 736,
    x: 42,
    y: 72,
    w: 652,
    h: 590,
    bgTone: '#FFFFFF',
  },
  discoPlanet: {
    id: 'discoPlanet',
    label: 'Engineer Planet',
    src: '/assets/aistudio/b3d88815dc8a690752d61c3c87e07ed2_f4ac6617.jpg',
    naturalW: 736,
    naturalH: 981,
    x: 16,
    y: 136,
    w: 704,
    h: 704,
    bgTone: '#FFFFFF',
  },
};

export interface ConceptMeta {
  id: ConceptId;
  index: string;
  navLabel: string;
  title: string;
  subtitle: string;
  rationale: string;
}

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'mode-toggle',
    index: '01',
    navLabel: 'Mode Toggle',
    title: 'Recruiter Mode ↔ Tech Girl Era Toggle',
    subtitle: 'Conservative editorial hero by default, rewarding curious visitors with an illustrated persona flip.',
    rationale: 'Keeps hiring managers grounded in crisp typography while letting personality shine on demand.',
  },
  {
    id: 'hypothesis',
    index: '02',
    navLabel: 'Hypothesis',
    title: 'Interactive P < 0.05 Hypothesis Card',
    subtitle: 'Transforms the scalloped P < 0.05 heart into a live normal distribution significance test.',
    rationale: 'Signals statistical rigor and experimentation fluency with one focused micro-visualization.',
  },
  {
    id: 'orbiting-atom',
    index: '03',
    navLabel: 'Orbit',
    title: 'Orbiting Atom Avatar & Single-Card Preview',
    subtitle: 'Centers the illustrated avatar or disco planet inside two orbital rings with 4 clickable skill nodes.',
    rationale: 'Preserves generous whitespace by displaying only one metric card at a time on hover or click.',
  },
  {
    id: 'notebook-cell',
    index: '04',
    navLabel: 'Notebook',
    title: 'Interactive Jupyter / Python Cell Hero',
    subtitle: 'Turns the bio into an executable Python cell with 10101 binary flicker and live stack output.',
    rationale: 'Speaks directly to Data & AI practitioners inside their native notebook mental model.',
  },
  {
    id: 'periodic-stickers',
    index: '05',
    navLabel: 'Stickers',
    title: 'Periodic Table Tiles + Draggable Sticker Tray',
    subtitle: 'Interactive element tiles paired with an optional bottom-corner tray for stamping stickers onto whitespace.',
    rationale: 'Loads 90% clean whitespace and only becomes a playful scrapbook if the visitor chooses to decorate.',
  },
];

export interface OrbitNode {
  id: string;
  label: string;
  shortTag: string;
  domain: string;
  metric: string;
  detail: string;
  ring: 'inner' | 'outer';
  angleDeg: number;
}

export const ORBIT_NODES: OrbitNode[] = [
  {
    id: 'python',
    label: 'Pretty in Python',
    shortTag: '</>',
    domain: 'Core Engineering & ML',
    metric: '40% faster inference',
    detail: 'Built production NLP retrieval and feature pipelines processing 1.2M+ records daily in Python.',
    ring: 'inner',
    angleDeg: -35,
  },
  {
    id: 'stats',
    label: 'P < 0.05',
    shortTag: 'P<0.05',
    domain: 'Statistical Modeling & A/B Testing',
    metric: '99.2% power confidence',
    detail: 'Designed Bayesian and frequentist experimentation frameworks guiding product launches across 8M users.',
    ring: 'outer',
    angleDeg: 40,
  },
  {
    id: 'ai',
    label: 'AI & LLM Systems',
    shortTag: 'AI',
    domain: 'Agents, Evals & RAG',
    metric: '-62% hallucination rate',
    detail: 'Architected automated LLM evaluation suites and hybrid vector search with deterministic citation checks.',
    ring: 'inner',
    angleDeg: 145,
  },
  {
    id: 'pipelines',
    label: 'Data Pipelines & SQL',
    shortTag: 'SQL',
    domain: 'Warehouse & Orchestration',
    metric: '99.95% SLA uptime',
    detail: 'Modeled dbt + Snowflake transformations cutting analytical query costs by $48k annually.',
    ring: 'outer',
    angleDeg: 220,
  },
];

export interface PeriodicTile {
  atomicNumber: string;
  symbol: string;
  name: string;
  weight: string;
  years: string;
  toolkit: string;
  impact: string;
}

export const PERIODIC_TILES: PeriodicTile[] = [
  {
    atomicNumber: '06',
    symbol: 'Da',
    name: 'Data',
    weight: '4.8 yrs',
    years: '4.8 Years',
    toolkit: 'SQL · dbt · Snowflake · Airflow',
    impact: 'Modeled 140+ analytical tables with automated schema tests.',
  },
  {
    atomicNumber: '13',
    symbol: 'Ai',
    name: 'Intelligence',
    weight: '3.5 yrs',
    years: '3.5 Years',
    toolkit: 'PyTorch · RAG · Eval Harnesses',
    impact: 'Deployed 6 production LLM workflows with sub-400ms P95 latency.',
  },
  {
    atomicNumber: '14',
    symbol: 'Py',
    name: 'Python',
    weight: '5.2 yrs',
    years: '5.2 Years',
    toolkit: 'pandas · scikit-learn · FastAPI',
    impact: 'Maintained core ML packages with 94% unit test coverage.',
  },
  {
    atomicNumber: '05',
    symbol: 'St',
    name: 'Statistics',
    weight: 'P < 0.05',
    years: 'A/B & Causal',
    toolkit: 'CUPED · Uplift · Sequential Tests',
    impact: 'Validated 60+ product experiments driving +11.4% net retention.',
  },
];
