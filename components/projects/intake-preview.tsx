import { BadgeCheck, GitBranch } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Classified Today", value: "42", note: "auto" },
  { label: "Matched", value: "88%", note: "confidence ≥ 60" },
  { label: "Auto-Routed", value: "31", note: "verified" },
  { label: "Needs Review", value: "6", note: "escalated" },
];

const queue = [
  {
    label: "Invoice — INV-1048, ₹482,000",
    evidence: "Matched PR #204 · 94/100",
    tag: "Verified & routed",
  },
  {
    label: "Quotation — RFQ-118 response",
    evidence: "Matched invited vendor · 71/100",
    tag: "Verified & routed",
  },
  {
    label: "Vendor application — Meridian Supplies",
    evidence: "Sanctions clear · litigation unverified",
    tag: "Needs review",
  },
];

const matchBreakdown = [
  { signal: "PO number", weight: "40%", score: "100" },
  { signal: "Vendor name", weight: "30%", score: "92" },
  { signal: "Amount", weight: "20%", score: "97" },
  { signal: "Date proximity", weight: "10%", score: "88" },
];

export function IntakePreview({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/40",
        className
      )}
      role="img"
      aria-label="Illustrative preview of the Intelligent Business Workflow Automation intake queue"
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface-sunken px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
        </div>
        <div className="ml-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Enterprise Intake Platform</span>
          <span className="text-border">/</span>
          <span>Preview</span>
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
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Intake queue</p>
          <ul className="mt-3 space-y-3">
            {queue.map((item) => (
              <li key={item.label} className="rounded-lg border border-border bg-surface-sunken/60 p-3">
                <p className="text-sm text-foreground">{item.label}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className={
                      item.tag === "Needs review" ? "border-warning/30 text-warning" : "border-brand/30 text-brand"
                    }
                  >
                    {item.tag}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{item.evidence}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 flex flex-col gap-3 bg-card p-5">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            <GitBranch className="size-3.5" />
            Match breakdown
          </div>
          <div className="flex-1 space-y-2 rounded-lg border border-border bg-surface-sunken/60 p-3">
            {matchBreakdown.map((row) => (
              <div key={row.signal} className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  {row.signal} <span className="text-muted-foreground/60">({row.weight})</span>
                </span>
                <span className="font-medium text-foreground">{row.score}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-[0.7rem] text-muted-foreground">
            <BadgeCheck className="size-3.5 text-brand" />
            Grounded in the deterministic matching engine
          </div>
        </div>
      </div>
    </div>
  );
}
