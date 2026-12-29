import { BadgeCheck, Quote } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Real output: Apple Inc., 10-K for fiscal 2025 vs fiscal 2026 (filing 0000320193-26-000026).
const stats = [
  { label: "New", value: "1", note: "added this year" },
  { label: "Removed", value: "0", note: "dropped" },
  { label: "Modified", value: "22", note: "text changed" },
  { label: "Unchanged", value: "5", note: "≥ 98.5% identical" },
];

const risks = [
  {
    label: "Issues related to artificial intelligence may result in reputational, competitive and financial harm…",
    evidence: "characters 76,496–81,093",
    tag: "New",
  },
  {
    label: "Future operating results depend upon the Company’s ability to obtain components, compute capacity and storage…",
    evidence: "text similarity 53%",
    tag: "Modified",
  },
  {
    label: "The Company is subject to the risks of adverse impacts from legal proceedings and government investigations.",
    evidence: "text similarity 65%",
    tag: "Modified",
  },
];

export function RiskDiffPreview({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/40",
        className
      )}
      role="img"
      aria-label="Preview of a year-over-year risk-factor comparison for Apple, with a verified quote"
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface-sunken px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
        </div>
        <div className="ml-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">sec-risk-diff</span>
          <span className="text-border">/</span>
          <span>Apple · Item 1A · FY2025 → FY2026</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card p-4">
            <p className="text-[0.7rem] text-muted-foreground">{stat.label}</p>
            <p className="mt-1.5 text-lg font-semibold text-foreground">{stat.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{stat.note}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-5">
        <div className="col-span-3 bg-card p-5">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Aligned risks</p>
          <ul className="mt-3 space-y-3">
            {risks.map((risk) => (
              <li key={risk.label} className="rounded-lg border border-border bg-surface-sunken/60 p-3">
                <p className="text-sm text-foreground">{risk.label}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className={risk.tag === "New" ? "border-brand/30 text-brand" : "border-warning/30 text-warning"}
                  >
                    {risk.tag}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{risk.evidence}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 flex flex-col gap-3 bg-card p-5">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            <Quote className="size-3.5" />
            Quote check
          </div>
          <div className="flex-1 rounded-lg border border-border bg-surface-sunken/60 p-3">
            <p className="text-xs leading-relaxed text-foreground">
              “Artificial intelligence technologies are increasingly integrated into the Company’s products and
              services and its business and operations.”
            </p>
            <p className="mt-3 text-[0.7rem] text-muted-foreground">
              filing 0000320193-26-000026 · characters 76,496–81,093
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[0.7rem] text-muted-foreground">
            <BadgeCheck className="size-3.5 text-brand" />
            Found verbatim by code, not judged by a model
          </div>
        </div>
      </div>
    </div>
  );
}
