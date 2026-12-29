import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { Project } from "@/types/project";

export function ProjectCard({ project }: { project: Project }) {
  const hasCaseStudy = Boolean(project.caseStudy);

  const cardBody = (
    <>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
        <p className="text-xs font-medium tracking-[0.15em] text-muted-foreground uppercase">
          {project.category}
        </p>
        <Badge
          variant="secondary"
          className="h-auto w-fit max-w-full shrink self-start overflow-visible text-wrap whitespace-normal leading-relaxed"
        >
          {project.statusLabel}
        </Badge>
      </div>
      <h3 className="mt-2 text-xl font-medium text-balance text-foreground">{project.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{project.tagline}</p>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {project.shortDescription}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Badge key={tag} variant="outline">
            {tag}
          </Badge>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-foreground">
        {hasCaseStudy ? (
          <>
            View case study
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </>
        ) : project.paperUrl ? (
          <>
            Read the paper on SSRN
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </>
        ) : (
          <span className="text-muted-foreground">Case study in progress</span>
        )}
      </div>
    </>
  );

  if (!hasCaseStudy && project.paperUrl) {
    return (
      <a
        href={project.paperUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition-colors hover:border-brand/40 hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        {cardBody}
      </a>
    );
  }

  if (!hasCaseStudy) {
    return (
      <div className="group flex flex-col rounded-2xl border border-border bg-card p-7">
        {cardBody}
      </div>
    );
  }

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition-colors hover:border-brand/40 hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      {cardBody}
    </Link>
  );
}
