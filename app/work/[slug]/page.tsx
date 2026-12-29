import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Code, ExternalLink } from "lucide-react";

import { CaseStudyHero } from "@/components/projects/case-study-hero";
import { CaseStudySection } from "@/components/projects/case-study-section";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { EvidenceModel } from "@/components/projects/evidence-model";
import { CapabilityTabs } from "@/components/projects/capability-tabs";
import { FinancePreview } from "@/components/projects/finance-preview";
import { IntakePreview } from "@/components/projects/intake-preview";
import { ContractPreview } from "@/components/projects/contract-preview";
import { FiscalogixPreview } from "@/components/projects/fiscalogix-preview";
import { ProcurementPreview } from "@/components/projects/procurement-preview";
import { RiskDiffPreview } from "@/components/projects/risk-diff-preview";
import { TableRagPreview } from "@/components/projects/table-rag-preview";
import { FilingAnalystPreview } from "@/components/projects/filing-analyst-preview";
import { SystemFlowDiagram } from "@/components/projects/system-flow-diagram";
import { BackendLayers } from "@/components/projects/backend-layers";
import { DataModelDiagram } from "@/components/projects/data-model-diagram";
import { TrustBoundaryList } from "@/components/projects/trust-boundary-list";
import { ArchitectureStatus } from "@/components/projects/architecture-status";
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

  const linkClass = cn(buttonVariants({ variant: "outline" }), "gap-1.5");
  const actions =
    project.githubUrl || project.paperUrl || project.demoUrl ? (
      <>
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <Code className="size-4" />
            Code on GitHub
          </a>
        )}
        {project.paperUrl && (
          <a href={project.paperUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <BookOpen className="size-4" />
            Read the paper
          </a>
        )}
        {project.demoUrl && (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <ExternalLink className="size-4" />
            Live demo
          </a>
        )}
      </>
    ) : undefined;

  return (
    <>
      <CaseStudyHero title={project.title} subtitle={caseStudy.heroSubtitle} tags={project.tags} actions={actions}>
        {slug === "finance-operations-intelligence" && <FinancePreview />}
        {slug === "intelligent-business-workflow-automation" && <IntakePreview />}
        {slug === "agentic-contract-lifecycle-management" && <ContractPreview />}
        {slug === "fiscalogix-ai" && <FiscalogixPreview />}
        {slug === "counselos-procurement-cloud" && <ProcurementPreview />}
        {slug === "sec-risk-diff" && <RiskDiffPreview />}
        {slug === "fin-table-rag" && <TableRagPreview />}
        {slug === "filing-analyst" && <FilingAnalystPreview />}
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
          <ArchitectureDiagram flow={caseStudy.architecture.flow} highlightRange={caseStudy.architecture.highlightRange} />
        </div>
        <p className="mx-auto mt-8 max-w-lg text-center text-sm text-muted-foreground">
          {caseStudy.architecture.note}
        </p>
      </CaseStudySection>

      <CaseStudySection eyebrow="Capabilities" title={caseStudy.capabilitiesHeading ?? "What the platform does"}>
        <CapabilityTabs capabilities={caseStudy.capabilities} />
      </CaseStudySection>

      {caseStudy.technicalArchitecture && (
        <>
          <CaseStudySection
            eyebrow="Technical architecture"
            title={caseStudy.technicalArchitecture.systemFlow.heading}
            muted
          >
            <p className="max-w-2xl text-muted-foreground">
              {caseStudy.technicalArchitecture.systemFlow.intro}
            </p>
            <div className="mt-10">
              <SystemFlowDiagram
                sources={caseStudy.technicalArchitecture.systemFlow.sources}
                sourcesLabel={caseStudy.technicalArchitecture.systemFlow.sourcesLabel}
                stages={caseStudy.technicalArchitecture.systemFlow.stages}
                boundaryLabel={caseStudy.technicalArchitecture.systemFlow.boundaryLabel}
                businessApplication={caseStudy.technicalArchitecture.systemFlow.businessApplication}
                boundaryNote={caseStudy.technicalArchitecture.systemFlow.boundaryNote}
              />
            </div>
          </CaseStudySection>

          <CaseStudySection title={caseStudy.technicalArchitecture.backend.heading}>
            <p className="max-w-2xl text-muted-foreground">{caseStudy.technicalArchitecture.backend.intro}</p>
            <div className="mt-8">
              <BackendLayers
                layers={caseStudy.technicalArchitecture.backend.layers}
                implementedLabel={caseStudy.technicalArchitecture.backend.implementedLabel}
                extensionLabel={caseStudy.technicalArchitecture.backend.extensionLabel}
              />
            </div>
          </CaseStudySection>

          <CaseStudySection title={caseStudy.technicalArchitecture.dataModel.heading} muted>
            <p className="max-w-2xl text-sm text-muted-foreground italic">
              Conceptual data model — {caseStudy.technicalArchitecture.dataModel.note}
            </p>
            <div className="mt-10">
              <DataModelDiagram
                chain={caseStudy.technicalArchitecture.dataModel.chain}
                dimensions={caseStudy.technicalArchitecture.dataModel.dimensions}
                entities={caseStudy.technicalArchitecture.dataModel.entities}
              />
            </div>
          </CaseStudySection>

          <CaseStudySection title={caseStudy.technicalArchitecture.dataToAi.heading}>
            <div className="mx-auto max-w-md">
              <ArchitectureDiagram
                flow={caseStudy.technicalArchitecture.dataToAi.steps}
                highlightRange={caseStudy.technicalArchitecture.dataToAi.highlightRange}
              />
            </div>
            <p className="mx-auto mt-8 max-w-lg text-balance text-center text-lg font-medium text-foreground">
              {caseStudy.technicalArchitecture.dataToAi.statement}
            </p>
          </CaseStudySection>

          <CaseStudySection title={caseStudy.technicalArchitecture.trustBoundary.heading} muted>
            <div className="mx-auto max-w-2xl">
              <EvidenceModel steps={caseStudy.technicalArchitecture.trustBoundary.flow} />
            </div>
            <div className="mt-8">
              <TrustBoundaryList
                canDo={caseStudy.technicalArchitecture.trustBoundary.canDo}
                cannotDo={caseStudy.technicalArchitecture.trustBoundary.cannotDo}
              />
            </div>
          </CaseStudySection>

          {caseStudy.architectureStatus && (
            <CaseStudySection title={caseStudy.architectureStatus.heading}>
              <ArchitectureStatus
                current={caseStudy.architectureStatus.current}
                extensible={caseStudy.architectureStatus.extensible}
                currentLabel={caseStudy.architectureStatus.currentLabel}
                extensibleLabel={caseStudy.architectureStatus.extensibleLabel}
              />
            </CaseStudySection>
          )}
        </>
      )}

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

      {caseStudy.reusability && (
        <CaseStudySection
          eyebrow={caseStudy.reusabilityEyebrow ?? "Client reusability"}
          title={caseStudy.reusability.heading}
          muted
        >
          <p className="max-w-2xl text-muted-foreground">{caseStudy.reusability.intro}</p>
          <div className="mt-10">
            <EvidenceModel steps={caseStudy.reusability.flow} />
          </div>
          <div className="mt-8">
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              Configurable areas
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {caseStudy.reusability.configurableAreas.map((area) => (
                <Badge key={area} variant="outline">
                  {area}
                </Badge>
              ))}
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {caseStudy.reusability.note}
          </p>
        </CaseStudySection>
      )}

      <CaseStudySection title="Technology" muted>
        <div className="space-y-6">
          {caseStudy.technologies.map((group) => (
            <div key={group.category}>
              <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                {group.category}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <Badge key={tech} variant="outline">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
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
