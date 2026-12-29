import { projects } from "@/data/projects";
import type { Project } from "@/types/project";

export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProject(): Project | undefined {
  return getAllProjects().find((project) => project.featured);
}

export function getLatestProjects(): Project[] {
  return getAllProjects().filter((project) => project.latest);
}

/** Research entries with a full write-up (published papers); placeholders without a case study stay hidden. */
export function getPublishedResearch(): Project[] {
  return getAllProjects().filter((project) => project.workType === "research" && project.caseStudy);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsWithCaseStudy(): Project[] {
  return getAllProjects().filter((project) => project.caseStudy);
}
