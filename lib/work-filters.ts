import type { WorkType } from "@/types/project";

export interface FilterOption {
  value: string;
  label: string;
  workType?: WorkType;
}

export const WORK_FILTERS: FilterOption[] = [
  { value: "all", label: "All" },
  { value: "products", label: "Products", workType: "product" },
  { value: "workflows", label: "Workflows", workType: "workflow" },
  // Research tab temporarily hidden — re-add once the research content is polished.
  // { value: "research", label: "Research", workType: "research" },
];

export function resolveWorkFilter(value: string | null): FilterOption {
  return WORK_FILTERS.find((filter) => filter.value === value) ?? WORK_FILTERS[0];
}
