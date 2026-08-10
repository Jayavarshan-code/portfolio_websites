import { ProjectCard } from "@/components/projects/project-card";
import type { Project } from "@/types/project";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}

      <div className="flex flex-col items-start justify-center rounded-2xl border border-dashed border-border p-7 text-muted-foreground">
        <p className="text-sm font-medium text-foreground">More systems in progress.</p>
        <p className="mt-2 text-sm leading-relaxed">
          New case studies are added here as they&apos;re built — this portfolio grows with
          the work.
        </p>
      </div>
    </div>
  );
}
