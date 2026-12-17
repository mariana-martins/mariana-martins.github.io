export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  storybookUrl?: string;
  appUrl?: string;
  caseStudyPath?: string;
  /** Button text when the page isn't a case study; "of <title>" follows it for screen readers */
  caseStudyLabel?: string;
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

/** Plain text, with `code` and [links](href) */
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

export interface Tiramisu {
  caption: string;
  /** From the top layer down */
  layers: Array<{ tier: string; ingredient: string; text: Paragraph }>;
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
  | 'plan'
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

export interface Comic {
  lines: Array<{ from: 'agent' | 'margot'; text: string }>;
  caption: string;
}

export type Teammate =
  'me' | 'antigravity' | 'local' | 'claude' | 'storybook' | 'figma' | 'fresh';

export interface JobTable {
  caption: string;
  jobs: Array<{ job: string; who: Teammate[]; text: Paragraph }>;
}

export interface PromptNotes {
  before: { title: string; text: string };
  after: {
    title: string;
    /** What each line of the prompt is there to do */
    parts: Array<{ label: string; text: string }>;
  };
}

export interface TokenAppetite {
  read: { count: number; label: string };
  written: { count: number; label: string };
  caption: string;
}

export interface ScoreCard {
  caption: string;
  scores: Array<{
    label: string;
    before: number;
    after: number;
    outOf: number;
  }>;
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

export interface Figure {
  caption: Paragraph;
  image: FigureImage;
}

export interface DesignSystemCaseStudy extends CaseStudyIntro {
  cover: Figure;
  ai: CaseStudySection & { comic: Comic; closing: Paragraph[] };
  team: CaseStudySection & { link: CaseStudyLink };
  workflow: CaseStudySection & { flow: Flow; closing: Paragraph[] };
  tokens: CaseStudySection & {
    tiramisu: Tiramisu;
    build: Paragraph[];
    steps: TokenStep[];
    flowCaption: Paragraph;
    palette: Figure;
  };
  types: CaseStudySection & {
    codeCaption: string;
    field: { paragraphs: Paragraph[]; caption: string; image: FigureImage };
    closing: Paragraph[];
  };
  guardrails: CaseStudySection & {
    checks: Guardrail[];
  };
  quality: CaseStudySection & { stats: Stat[] };
  inspection: CaseStudySection & { scores: ScoreCard; closing: Paragraph[] };
  steps: CaseStudySection & { items: GuideStep[] };
}

export interface AgentsCaseStudy extends CaseStudyIntro {
  intro: CaseStudySection;
  models: CaseStudySection & { appetite: TokenAppetite };
  jobs: CaseStudySection & { table: JobTable };
  prompts: CaseStudySection & { notes: PromptNotes };
  rules: CaseStudySection & { rulesCaption: Paragraph; closing: Paragraph[] };
  docs: CaseStudySection & { sources: Comparison; choosing: Paragraph[] };
  docsTest: CaseStudySection & {
    briefCaption: Paragraph;
    closing: Paragraph[];
  };
  wrapUp: CaseStudySection;
}

/** A search address, explained part by part */
export interface SearchUrl {
  origin: string;
  parts: Array<{ name: string; value: string; text: string }>;
  caption: string;
}

export interface BeforeAfter {
  caption: string;
  rows: Array<{ what: string; before: string; after: string }>;
}

export interface FitMySpaceCaseStudy extends CaseStudyIntro {
  product: CaseStudySection & { figure: Figure };
  search: CaseStudySection & {
    url: SearchUrl;
    validation: Paragraph[];
    codeCaption: Paragraph;
    closing: Paragraph[];
  };
  pictures: CaseStudySection & { figure: Figure };
  workflow: CaseStudySection & { scene: MigrationScene };
  migration: CaseStudySection & {
    outcome: BeforeAfter;
    closing: Paragraph[];
  };
  quality: CaseStudySection & { stats: Stat[] };
  wrapUp: CaseStudySection;
}

export interface NotFoundContent {
  eyebrow: string;
  title: string;
  lead: string;
}
