import type { Metadata } from "next";
import { Suspense } from "react";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectGrid } from "@/components/projects/project-grid";
import { WorkFilters } from "@/components/projects/work-filters";
import { getAllProjects } from "@/lib/projects";
import { WORK_FILTERS } from "@/lib/work-filters";
import type { Project } from "@/types/project";

/**
 * Static markup shown before the client-side filter hydrates — mirrors the
 * default "All" view so there's no visible flash for the common case of
 * landing on /work with no `?category=` query string.
 */
function WorkFiltersFallback({ projects }: { projects: Project[] }) {
  return (
    <div>
      <Tabs defaultValue="all" className="w-full gap-0">
        <TabsList
          variant="line"
          className="!h-auto w-full flex-wrap justify-start gap-y-1 border-b border-border pb-1"
        >
          {WORK_FILTERS.map((filter) => (
            <TabsTrigger key={filter.value} value={filter.value} className="px-3 py-2">
              {filter.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <div className="mt-10">
        <ProjectGrid projects={projects} />
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Work",
  description:
    "Systems built at the intersection of data engineering, analytics, AI and business automation.",
};

export default function WorkPage() {
  // Research is listed only when it has a full write-up (a published paper);
  // placeholder research entries without a case study stay hidden.
  const projects = getAllProjects().filter(
    (project) => project.workType !== "research" || Boolean(project.caseStudy)
  );

  return (
    <div className="container-page py-16 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">Work</p>
        <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Systems built for real business workflows.
        </h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Each system below combines data engineering, analytics, AI and automation to solve a
          specific business problem — not a demo, a working architecture.
        </p>
      </div>

      <div className="mt-14">
        <Suspense fallback={<WorkFiltersFallback projects={projects} />}>
          <WorkFilters projects={projects} />
        </Suspense>
      </div>
    </div>
  );
}
