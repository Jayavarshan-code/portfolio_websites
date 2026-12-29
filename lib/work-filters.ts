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
  // Only research with a full write-up is listed (see app/work/page.tsx); placeholders stay hidden.
  { value: "research", label: "Research", workType: "research" },
];

export function resolveWorkFilter(value: string | null): FilterOption {
  return WORK_FILTERS.find((filter) => filter.value === value) ?? WORK_FILTERS[0];
}
