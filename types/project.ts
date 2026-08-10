export type ProjectStatus = "live" | "in-progress" | "concept";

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
  note: string;
}

export interface CaseStudyContent {
  heroSubtitle: string;
  problem: CaseStudyTextBlock;
  whyItMatters: CaseStudyTextBlock;
  solution: CaseStudySolution;
  architecture: CaseStudyArchitecture;
  capabilities: ProjectCapability[];
  aiApproach: CaseStudyTextBlock;
  evidenceModel: CaseStudyEvidenceModel;
  technologies: string[];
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
  caseStudy?: CaseStudyContent;
  order: number;
}
