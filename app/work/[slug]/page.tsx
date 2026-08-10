import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { CaseStudyHero } from "@/components/projects/case-study-hero";
import { CaseStudySection } from "@/components/projects/case-study-section";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { EvidenceModel } from "@/components/projects/evidence-model";
import { CapabilityTabs } from "@/components/projects/capability-tabs";
import { FinancePreview } from "@/components/projects/finance-preview";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getProjectBySlug, getProjectsWithCaseStudy } from "@/lib/projects";

export function generateStaticParams() {
  return getProjectsWithCaseStudy().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project?.caseStudy) return {};

  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project?.caseStudy) {
    notFound();
  }

  const { caseStudy } = project;

  return (
    <>
      <CaseStudyHero title={project.title} subtitle={caseStudy.heroSubtitle} tags={project.tags}>
        {slug === "finance-operations-intelligence" && <FinancePreview />}
      </CaseStudyHero>

      <CaseStudySection eyebrow="The problem" title={caseStudy.problem.heading}>
        <div className="max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
          {caseStudy.problem.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection title={caseStudy.whyItMatters.heading} muted>
        <div className="max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
          {caseStudy.whyItMatters.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection eyebrow="The solution" title={caseStudy.solution.heading}>
        <p className="max-w-2xl text-muted-foreground">{caseStudy.solution.intro}</p>
        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {caseStudy.solution.items.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-border bg-card p-4 text-sm text-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      </CaseStudySection>

      <CaseStudySection eyebrow="Architecture" title={caseStudy.architecture.heading} muted>
        <p className="max-w-2xl text-muted-foreground">{caseStudy.architecture.intro}</p>
        <div className="mt-10">
          <ArchitectureDiagram
            flow={caseStudy.architecture.flow}
            highlightFrom={caseStudy.architecture.flow.length - 2}
          />
        </div>
        <p className="mx-auto mt-8 max-w-lg text-center text-sm text-muted-foreground">
          {caseStudy.architecture.note}
        </p>
      </CaseStudySection>

      <CaseStudySection eyebrow="Capabilities" title="What the platform does">
        <CapabilityTabs capabilities={caseStudy.capabilities} />
      </CaseStudySection>

      <CaseStudySection title={caseStudy.aiApproach.heading} muted>
        <div className="max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
          {caseStudy.aiApproach.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection eyebrow="Evidence model" title={caseStudy.evidenceModel.heading}>
        <EvidenceModel
          steps={caseStudy.evidenceModel.steps}
          note={caseStudy.evidenceModel.note}
          intro={caseStudy.evidenceModel.intro}
        />
      </CaseStudySection>

      <CaseStudySection title="Technology" muted>
        <div className="flex flex-wrap gap-2">
          {caseStudy.technologies.map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection eyebrow="Outcome" title={caseStudy.outcome.heading}>
        <div className="max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
          {caseStudy.outcome.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection title={caseStudy.reflection.heading} muted>
        <div className="max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
          {caseStudy.reflection.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </CaseStudySection>

      <section className="border-t border-border">
        <div className="container-page flex flex-col items-center gap-5 py-20 text-center">
          <h2 className="text-2xl font-semibold text-foreground">
            Interested in a similar system?
          </h2>
          <Link href="/contact" className={cn(buttonVariants({ size: "lg" }))}>
            Start a conversation
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
