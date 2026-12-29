export type ProjectStatus = "live" | "in-progress" | "concept";

export type WorkType = "product" | "workflow" | "research";

export interface ProjectCapability {
  title: string;
  description: string;
}

export interface CaseStudyStep {
  label: string;
  description: string;
}

export interface CaseStudyTextBlock {
  heading: string;
  body: string[];
}

export interface CaseStudySolution {
  heading: string;
  intro: string;
  items: string[];
}

export interface CaseStudyEvidenceModel {
  heading: string;
  intro: string;
  steps: string[];
  note: string;
}

export interface CaseStudyArchitecture {
  heading: string;
  intro: string;
  flow: string[];
  /** Inclusive [start, end] index range within `flow` to highlight as the AI portion. */
  highlightRange: [number, number];
  note: string;
}

export interface TechnologyCategory {
  category: string;
  items: string[];
}

/**
 * A labeled stage in a system-flow diagram, optionally with sub-items shown
 * inside the stage card. `tone` controls color (deterministic vs AI); stages
 * are rendered in array order, with a boundary divider inserted automatically
 * wherever tone changes — so AI can sit anywhere in the pipeline, not just
 * at the end.
 */
export interface ArchitectureStageGroup {
  label: string;
  items?: string[];
  /** De-emphasized secondary line rendered below `items` (e.g. underlying technical actions behind a primary business decision). */
  secondaryItems?: string[];
  tone: "deterministic" | "ai";
}

export interface TechnicalArchitectureSystemFlow {
  heading: string;
  intro: string;
  sources: string[];
  /** Overrides the default "Data sources" label above the source chips. */
  sourcesLabel?: string;
  stages: ArchitectureStageGroup[];
  /** Overrides the default divider label at the deterministic/AI tone boundary. */
  boundaryLabel?: string;
  businessApplication: string[];
  boundaryNote: string;
}

/** One layer of a backend architecture diagram. `extensible` items are explicitly not implemented today. */
export interface BackendLayer {
  name: string;
  current: string[];
  extensible?: string[];
  note?: string;
}

export interface TechnicalArchitectureBackend {
  heading: string;
  intro: string;
  layers: BackendLayer[];
  /** Overrides the default "Implemented today" legend label — use for concept case studies where nothing is actually built yet. */
  implementedLabel?: string;
  /** Overrides the default "Extension point" legend label. */
  extensionLabel?: string;
}

export interface TechnicalArchitectureDataModel {
  heading: string;
  note: string;
  chain: string[];
  dimensions: string[];
  entities: string[];
}

export interface TechnicalArchitectureDataToAi {
  heading: string;
  steps: string[];
  /** Inclusive [start, end] index range within `steps` to highlight as the AI portion. Omit when the flow is entirely deterministic. */
  highlightRange?: [number, number];
  statement: string;
}

export interface TechnicalArchitectureTrustBoundary {
  heading: string;
  flow: string[];
  canDo: string[];
  cannotDo: string[];
}

export interface TechnicalArchitecture {
  systemFlow: TechnicalArchitectureSystemFlow;
  backend: TechnicalArchitectureBackend;
  dataModel: TechnicalArchitectureDataModel;
  dataToAi: TechnicalArchitectureDataToAi;
  trustBoundary: TechnicalArchitectureTrustBoundary;
}

export interface ReusabilityContent {
  heading: string;
  intro: string;
  flow: string[];
  configurableAreas: string[];
  note: string;
}

export interface ArchitectureStatus {
  heading: string;
  current: string[];
  extensible: string[];
  /** Overrides the default "Current MVP" column label — use for concept case studies where nothing is actually built yet. */
  currentLabel?: string;
  /** Overrides the default "Architecture ready for extension" column label. */
  extensibleLabel?: string;
}

export interface CaseStudyContent {
  heroSubtitle: string;
  problem: CaseStudyTextBlock;
  whyItMatters: CaseStudyTextBlock;
  solution: CaseStudySolution;
  architecture: CaseStudyArchitecture;
  capabilities: ProjectCapability[];
  /** Overrides the default "What the platform does" heading above the capability tabs — use for non-product case studies (e.g. research). */
  capabilitiesHeading?: string;
  aiApproach: CaseStudyTextBlock;
  evidenceModel: CaseStudyEvidenceModel;
  technicalArchitecture?: TechnicalArchitecture;
  reusability?: ReusabilityContent;
  /** Overrides the default "Client reusability" eyebrow above the reusability section — use for open-source or research work. */
  reusabilityEyebrow?: string;
  architectureStatus?: ArchitectureStatus;
  technologies: TechnologyCategory[];
  outcome: CaseStudyTextBlock;
  reflection: CaseStudyTextBlock;
}

/**
 * Central content model for every project shown in /work and on the
 * homepage. Add a new project by appending an entry to
 * `data/projects.ts` — no page or component changes required.
 * `caseStudy` is only present for projects with a full case-study route.
 */
export interface Project {
  slug: string;
  workType: WorkType;
  title: string;
  category: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  tags: string[];
  featured: boolean;
  status: ProjectStatus;
  statusLabel: string;
  capabilities: ProjectCapability[];
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  /** Link to a published paper (e.g. SSRN); shown as a button on the case-study page. */
  paperUrl?: string;
  /** Shown in the home page's "Latest work" section. */
  latest?: boolean;
  caseStudy?: CaseStudyContent;
  order: number;
}
