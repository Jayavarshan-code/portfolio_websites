"use client";

import { useRouter, useSearchParams } from "next/navigation";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectGrid } from "@/components/projects/project-grid";
import { WORK_FILTERS, resolveWorkFilter } from "@/lib/work-filters";
import type { Project } from "@/types/project";

export function WorkFilters({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = resolveWorkFilter(searchParams.get("category"));

  const filtered = active.workType
    ? projects.filter((project) => project.workType === active.workType)
    : projects;

  function handleChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete("category");
    } else {
      params.set("category", value);
    }
    const query = params.toString();
    router.push(query ? `/work?${query}` : "/work", { scroll: false });
  }

  return (
    <div>
      <Tabs value={active.value} onValueChange={(value) => handleChange(value as string)} className="w-full gap-0">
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
        <ProjectGrid projects={filtered} />
      </div>
    </div>
  );
}
