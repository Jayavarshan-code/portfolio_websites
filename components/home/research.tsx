import Link from "next/link";
import { ArrowRight, BookOpen, FlaskConical } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/section-heading";
import { getPublishedResearch } from "@/lib/projects";

export function Research() {
  const papers = getPublishedResearch();

  return (
    <section className="border-t border-border">
      <div className="container-page py-20 sm:py-28">
        <SectionHeading eyebrow="Research & thinking" title="Where computation ends and AI begins." />

        {papers.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6">
            {papers.map((paper) => (
              <Link
                key={paper.slug}
                href={`/work/${paper.slug}`}
                className="group rounded-2xl border border-border bg-card p-8 transition-colors hover:border-brand/40 hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 sm:p-10"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-md border border-border bg-secondary text-brand">
                    <BookOpen className="size-4" strokeWidth={1.75} />
                  </span>
                  <Badge variant="outline">Paper</Badge>
                  <Badge variant="secondary" className="h-auto text-wrap whitespace-normal">
                    {paper.statusLabel}
                  </Badge>
                </div>

                <h3 className="mt-5 text-xl font-medium text-balance text-foreground sm:text-2xl">
                  {paper.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{paper.tagline}</p>
                <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                  {paper.shortDescription}
                </p>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                  Read the research write-up
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-6 rounded-2xl border border-border bg-card p-8 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-md border border-border bg-secondary text-brand">
              <FlaskConical className="size-4" strokeWidth={1.75} />
            </span>
            <Badge variant="outline">Ongoing research</Badge>
          </div>

          <h3 className="mt-5 text-xl font-medium text-foreground sm:text-2xl">
            ABVIE — Automated Business Valuation &amp; Intelligence Engine
          </h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
            Ongoing research into deterministic financial computation and AI interpretation —
            specifically, keeping business valuation math inside validated, testable engines
            and using language models only to explain and narrate results, never to calculate
            them. The same principle behind the separation in Finance Operations Intelligence,
            explored as its own line of research.
          </p>
          <p className="mt-6 text-xs text-muted-foreground">Full write-up in progress.</p>
        </div>
      </div>
    </section>
  );
}
