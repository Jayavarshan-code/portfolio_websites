import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { FinancePreview } from "@/components/projects/finance-preview";
import { getFeaturedProject } from "@/lib/projects";

export function FeaturedProject() {
  const project = getFeaturedProject();
  if (!project) return null;

  return (
    <section className="border-t border-border">
      <div className="container-page py-20 sm:py-28">
        <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">
          Featured system
        </p>

        <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {project.title}
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">{project.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
          {project.longDescription}
        </p>

        <FinancePreview className="mt-10" />
        <p className="mt-3 text-xs text-muted-foreground">
          Illustrative product preview — {project.statusLabel.toLowerCase()}.
        </p>

        <Link
          href={`/work/${project.slug}`}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-brand"
        >
          View case study
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
