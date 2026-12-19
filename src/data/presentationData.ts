export interface SectionMeta {
  id: string
  number: string
  title: string
  subtitle: string
  targetSeconds: number
}

export const PRESENTATION_SECTIONS: SectionMeta[] = [
  { id: 'opening', number: '01', title: 'CINEMATIC OPENING', subtitle: 'Environmental Detection', targetSeconds: 20 },
  { id: 'problem', number: '02', title: 'THE PROBLEM', subtitle: 'Operational Challenges', targetSeconds: 18 },
  { id: 'introduction', number: '03', title: 'INTRODUCING FLAME ON', subtitle: 'System Architecture', targetSeconds: 20 },
  { id: 'simulation', number: '04', title: 'FIRE SIMULATION', subtitle: 'Spatial Spread Model', targetSeconds: 25 },
  { id: 'intelligence', number: '05', title: 'PREDICTIVE INTELLIGENCE', subtitle: 'Vulnerability & Monte Carlo', targetSeconds: 22 },
  { id: 'coordination', number: '06', title: 'MULTI-AGENT COORDINATION', subtitle: 'Resource Dispatch', targetSeconds: 22 },
  { id: 'evaluation', number: '07', title: 'EXPERIMENTAL EVALUATION', subtitle: 'Benchmarks & Integrity', targetSeconds: 25 },
  { id: 'handoff', number: '08', title: 'LIVE IMPLEMENTATION', subtitle: 'System Handoff', targetSeconds: 15 },
  { id: 'closing', number: '09', title: 'CLOSING', subtitle: 'The Fireline', targetSeconds: 13 },
]

export const PROBLEM_CHALLENGES = [
  {
    code: '01',
    title: 'CHANGING WEATHER CONDITIONS',
    detail: 'Shifting wind vectors, humidity drops, and thermal spikes alter fire fronts faster than static plans can adapt.',
  },
  {
    code: '02',
    title: 'UNPREDICTABLE FIRE BEHAVIOUR',
    detail: 'Terrain slope, fuel moisture, and spotting dynamics create non-linear propagation across neighbouring zones.',
  },
  {
    code: '03',
    title: 'VULNERABLE FOREST REGIONS',
    detail: 'Dense canopy and dry undergrowth create high-risk corridors where delayed intervention escalates spread.',
  },
  {
    code: '04',
    title: 'LIMITED FIREFIGHTING RESOURCES',
    detail: 'Crews, tankers, and suppression units must be allocated across competing fronts under strict operational budgets.',
  },
] as const

export interface ArchitectureModule {
  id: string
  name: string
  role: string
  tier: 'core' | 'intelligence' | 'operations' | 'data'
}

export const ARCHITECTURE_MODULES: ArchitectureModule[] = [
  { id: 'command', name: 'Command Centre', role: 'Unified operational interface & decision orchestration', tier: 'core' },
  { id: 'simulation', name: 'Fire Simulation', role: '64 × 64 cellular propagation across 4,096 terrain cells', tier: 'intelligence' },
  { id: 'predictive', name: 'Predictive Intelligence', role: 'Multi-factor risk scoring & Monte Carlo ensemble runs', tier: 'intelligence' },
  { id: 'agents', name: 'Agent Management', role: 'Unit telemetry, routing state & assignment tracking', tier: 'operations' },
  { id: 'optimisation', name: 'Resource Optimisation', role: 'Dispatch strategy selection & allocation solver', tier: 'operations' },
  { id: 'analytics', name: 'Performance Analytics', role: 'Containment time, distance & consumption metrics', tier: 'operations' },
  { id: 'data', name: 'Data Management', role: 'Local spatial layers, cleaning & grid mapping pipeline', tier: 'data' },
  { id: 'validation', name: 'External Validation', role: 'NASA FIRMS comparison & alignment verification', tier: 'data' },
]

export const RISK_FACTORS = [
  { label: 'Vegetation density', weight: 30 },
  { label: 'Fuel dryness', weight: 28 },
  { label: 'Terrain slope', weight: 15 },
  { label: 'Wind speed', weight: 15 },
  { label: 'Temperature', weight: 12 },
] as const

export const DISPATCH_STRATEGIES = [
  { code: '01', name: 'NEAREST-CELL DISPATCH', summary: 'Assigns each available unit to the closest active perimeter cell.' },
  { code: '02', name: 'HUNGARIAN MATCHING', summary: 'Solves global minimum-cost assignment between units and target cells.' },
  { code: '03', name: 'HEAD INTERCEPTION', summary: 'Prioritises high-velocity fire head cells aligned with wind vector.' },
  { code: '04', name: 'ZONE CLUSTERING', summary: 'Groups nearby active cells into coordinated regional suppression sectors.' },
] as const

export const STANDARD_SCENARIO_METRICS = [
  { metric: 'Burned area', baselineLabel: '0 ha', optimisedLabel: '0 ha', baseline: 0, optimised: 0 },
  { metric: 'Containment time', baselineLabel: '50 min', optimisedLabel: '50 min', baseline: 50, optimised: 50 },
  { metric: 'Resource consumption', baselineLabel: '202', optimisedLabel: '182', baseline: 202, optimised: 182 },
  { metric: 'Travel distance', baselineLabel: '15,189.2 m', optimisedLabel: '15,304.9 m', baseline: 15189.2, optimised: 15304.9 },
  { metric: 'Contained cells', baselineLabel: '7', optimisedLabel: '8', baseline: 7, optimised: 8 },
] as const

export const HIGH_STRESS_METRICS = [
  { metric: 'Burned area', baselineLabel: '3,322 ha', optimisedLabel: '3,397 ha', baseline: 3322, optimised: 3397 },
  { metric: 'Resource consumption', baselineLabel: '1,476', optimisedLabel: '1,260', baseline: 1476, optimised: 1260 },
  { metric: 'Travel distance', baselineLabel: '30,392.3 m', optimisedLabel: '68,913 m', baseline: 30392.3, optimised: 68913 },
  { metric: 'Containment', baselineLabel: 'Uncontained', optimisedLabel: 'Uncontained', baseline: 0, optimised: 0 },
] as const

export const VALIDATION_PIPELINE = [
  'RAW DATA',
  'VALIDATION',
  'CLEANING',
  'GRID MAPPING',
  'ANALYSIS',
] as const
