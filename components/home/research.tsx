import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/section-heading";
import { getPublishedResearch } from "@/lib/projects";
import type { Project } from "@/types/project";

function PaperCardBody({ paper }: { paper: Project }) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-md border border-border bg-secondary text-brand">
          <BookOpen className="size-4" strokeWidth={1.75} />
        </span>
        <Badge variant="outline">Paper</Badge>
        <Badge variant="secondary" className="h-auto text-wrap whitespace-normal">
          {paper.statusLabel}
        </Badge>
      </div>

      <h3 className="mt-5 text-xl font-medium text-balance text-foreground sm:text-2xl">{paper.title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{paper.tagline}</p>
      <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{paper.shortDescription}</p>

      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
        {paper.caseStudy ? "Read the research write-up" : "Read the paper on SSRN"}
        {paper.caseStudy ? (
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        ) : (
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        )}
      </span>
    </>
  );
}

const cardClass =
  "group rounded-2xl border border-border bg-card p-8 transition-colors hover:border-brand/40 hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 sm:p-10";

export function Research() {
  const papers = getPublishedResearch();
  if (papers.length === 0) return null;

  return (
    <section className="border-t border-border">
      <div className="container-page py-20 sm:py-28">
        <SectionHeading eyebrow="Research & papers" title="Where computation ends and AI begins." />

        <div className="mt-10 grid grid-cols-1 gap-6">
          {papers.map((paper) =>
            paper.caseStudy ? (
              <Link key={paper.slug} href={`/work/${paper.slug}`} className={cardClass}>
                <PaperCardBody paper={paper} />
              </Link>
            ) : (
              <a key={paper.slug} href={paper.paperUrl} target="_blank" rel="noopener noreferrer" className={cardClass}>
                <PaperCardBody paper={paper} />
              </a>
            )
          )}
        </div>
      </div>
    </section>
  );
}
