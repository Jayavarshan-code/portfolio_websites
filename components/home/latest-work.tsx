import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ProjectCard } from "@/components/projects/project-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { getLatestProjects } from "@/lib/projects";

export function LatestWork() {
  const projects = getLatestProjects();
  if (projects.length === 0) return null;

  return (
    <section className="border-t border-border">
      <div className="container-page py-20 sm:py-28">
        <SectionHeading
          eyebrow="Latest work"
          title="Measured systems over SEC filings."
          description="Three open-source projects that read real 10-K filings: what changed in the risk factors, the exact reported figures, and one assistant that answers from both — each with its evaluation and its limits stated."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <Link
          href="/work"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-brand"
        >
          See all work
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
