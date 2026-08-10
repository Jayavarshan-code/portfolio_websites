import type { Metadata } from "next";

import { ProjectGrid } from "@/components/projects/project-grid";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Systems built at the intersection of data engineering, analytics, AI and business automation.",
};

export default function WorkPage() {
  const projects = getAllProjects();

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
        <ProjectGrid projects={projects} />
      </div>
    </div>
  );
}
