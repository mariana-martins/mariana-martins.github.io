export interface Project {
  id: string;
  title: string;
  description: string;
  summary?: string;
  technologies: string[];
  githubUrl?: string;
  storybookUrl?: string;
  appUrl?: string;
  caseStudyPath?: string;
}

export interface Experience {
  id: string;
  company?: string;
  website?: string;
  position: string;
  startDate: string;
  endDate?: string;
  description: string;
  technologies: string[];
}

export interface Contact {
  name: string;
  email: string;
  linkedIn: string;
  github: string;
  address: string;
  /** Closing line of the home page, above the contact links */
  invitation: string;
}

export interface FunFact {
  id: string;
  question: string;
  fact: string;
}

export type PickStatus = 'planned' | 'in-progress' | 'completed';
export type PickRating = 1 | 2 | 3 | 4 | 5;

interface PickBase {
  id: string;
  title: string;
  status: PickStatus;
  rating?: PickRating;
  finishedAt?: string;
  note?: string;
  link?: string;
  featured?: boolean;
}

/** `category` decides which credit fields exist */
export type PickItem =
  | (PickBase & { category: 'book'; author: string })
  | (PickBase & { category: 'audiobook'; author: string })
  | (PickBase & { category: 'course'; author: string; platform?: string })
  | (PickBase & { category: 'movie'; director: string; year?: number })
  | (PickBase & { category: 'series'; creator: string; year?: number });

export type PickCategory = PickItem['category'];

/** The union member for one category, e.g. `PickOfCategory<'book'>` */
export type PickOfCategory<C extends PickCategory> = Extract<
  PickItem,
  { category: C }
>;

export interface Profile {
  title: string;
  pitch: string;
  facts: string[];
}

export interface PortfolioData {
  profile: Profile;
  introduction: string;
  projects: Project[];
  experience: Experience[];
  contact: Contact;
  funFacts: FunFact[];
  picks: PickItem[];
}
export interface Section {
  id: string;
  label: string;
}

export type CodeLine = Array<[text: string, color: string]>;

export interface Stat {
  value: string;
  label: string;
}

export interface FigureImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type Paragraph = string;

export interface Era {
  id: string;
  when: string;
  title: string;
  paragraphs: Paragraph[];
  list?: string[];
  stats?: Stat[];
  screenshot?: { src: string; alt: string; when: string };
}

export interface SiteHistory {
  eyebrow: string;
  title: string;
  lead: string;
  eras: Era[];
  details: { title: string; items: string[] };
  repoUrl: string;
}

export interface TokenStep {
  tier: string;
  token: string;
}

export type DesignDecisionId =
  'source-of-truth' | 'combobox' | 'css-modules' | 'agent-docs';

export type AgentRuleId = 'review' | 'scope' | 'consistency' | 'sources';

export type MigrationDecisionId = 'smart-components' | 'journeys';

export interface CaseStudyNote<Id extends string> {
  id: Id;
  title: string;
  text: Paragraph;
}

export type GuardrailId = 'tiers' | 'contrast' | 'tokens' | 'imports';

export interface Guardrail {
  id: GuardrailId;
  rule: string;
  check: Paragraph;
}

export interface CaseStudySection {
  id: string;
  title: string;
  paragraphs: Paragraph[];
}

export type FlowIcon =
  | 'design'
  | 'agent'
  | 'model'
  | 'tokens'
  | 'component'
  | 'docs'
  | 'index'
  | 'rules';

export interface FlowNode {
  id: string;
  icon: FlowIcon;
  title: string;
  detail: Paragraph;
  /** Ids of the nodes in the stage before that lead here */
  from?: string[];
}

export interface FlowStage {
  id: string;
  label: string;
  /** The line shown while this stage is lit */
  step: Paragraph;
  nodes: FlowNode[];
}

export interface DecisionRule {
  id: string;
  job: string;
  use: string;
  not: string;
}

export type DecisionStepId =
  'brief' | 'text' | 'choice' | 'setting' | 'save' | 'checks';

export interface DecisionMapScene {
  caption: Paragraph;
  title: string;
  columns: [job: string, use: string, not: string];
  rules: DecisionRule[];
  /** `rule` is the id of the row that answers this step */
  steps: Array<{ id: DecisionStepId; text: Paragraph; rule?: string }>;
}

export type MigrationStepId =
  | 'before'
  | 'drop-ins'
  | 'forms'
  | 'page-parts'
  | 'layout'
  | 'styles'
  | 'images'
  | 'live';

export interface MigrationScene {
  caption: Paragraph;
  planTitle: string;
  modelsTitle: string;
  models: Array<{ id: string; name: string; role: string }>;
  products: Array<{ id: string; src: string }>;
  /** `task` is its line in the plan; `models` names who works on it */
  steps: Array<{
    id: MigrationStepId;
    text: Paragraph;
    task?: string;
    models?: string[];
  }>;
}

export interface Flow {
  caption: string;
  stages: FlowStage[];
}

/** The first cell of each row is its header */
export interface Comparison {
  caption: string;
  columns: string[];
  rows: Paragraph[][];
}

export interface CaseStudyLink {
  label: string;
  href: string;
}

export interface CaseStudyIntro {
  eyebrow: string;
  title: string;
  lead: string;
  status: { label: string; text: string };
  role: string;
  builtWith: string;
  /** ISO date, e.g. 2026-11-11 */
  updated: string;
  /** The first one is the primary action */
  links: CaseStudyLink[];
}

export interface GuideStep {
  id: string;
  title: string;
  text: Paragraph;
  /** Marks the step that stands out */
  badge?: string;
  checklist?: Array<{ term: string; text: Paragraph }>;
}

export interface DesignSystemCaseStudy extends CaseStudyIntro {
  workflow: CaseStudySection & { flow: Flow };
  ai: CaseStudySection & { stats: Stat[]; roles: Comparison };
  building: CaseStudySection & {
    tools: Comparison;
    rules: Array<CaseStudyNote<AgentRuleId>>;
  };
  tokens: CaseStudySection & {
    steps: TokenStep[];
    flowCaption: Paragraph;
    palette: { caption: string; image: FigureImage };
  };
  types: CaseStudySection & {
    codeCaption: string;
    states: { caption: string; images: FigureImage[] };
    field: { paragraphs: Paragraph[]; caption: string; image: FigureImage };
  };
  guardrails: CaseStudySection & { checks: Guardrail[] };
  decisions: CaseStudySection & {
    records: Array<CaseStudyNote<DesignDecisionId>>;
  };
  agents: CaseStudySection & {
    sources: Comparison;
    choosing: Paragraph[];
    map: DecisionMapScene;
  };
  lessons: CaseStudySection & { fixes: Comparison; closing: Paragraph[] };
  inspection: CaseStudySection & { scores: Comparison; closing: Paragraph[] };
  quality: CaseStudySection & { stats: Stat[] };
  steps: CaseStudySection & { items: GuideStep[] };
}

export interface FitMySpaceCaseStudy extends CaseStudyIntro {
  product: CaseStudySection & {
    figure: { caption: string; image: FigureImage };
  };
  workflow: CaseStudySection & { scene: MigrationScene };
  migration: CaseStudySection & {
    plan: Comparison;
    records: Array<CaseStudyNote<MigrationDecisionId>>;
    outcome: Comparison;
    closing: Paragraph[];
  };
  localModels: CaseStudySection & { tradeoffs: Comparison; models: Comparison };
  quality: CaseStudySection & { stats: Stat[] };
}

export interface NotFoundContent {
  eyebrow: string;
  title: string;
  lead: string;
}
