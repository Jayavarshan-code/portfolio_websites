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

/** A research entry is shown once it has a case study or a published paper; placeholders stay hidden. */
export function isPublishedResearch(project: Project): boolean {
  return project.workType === "research" && Boolean(project.caseStudy || project.paperUrl);
}

export function getPublishedResearch(): Project[] {
  return getAllProjects().filter(isPublishedResearch);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsWithCaseStudy(): Project[] {
  return getAllProjects().filter((project) => project.caseStudy);
}
