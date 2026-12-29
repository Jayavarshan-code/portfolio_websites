import { BadgeCheck, Split } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Real output: `filing-analyst brief AAPL` (no model), fiscal 2025 vs fiscal 2026, and the router's measured test score.
const stats = [
  { label: "Router, test half", value: "97.8%", note: "89 of 91 routed right" },
  { label: "Full briefs", value: "101", note: "of 105 companies" },
  { label: "Risk answers", value: "0", note: "model calls needed" },
  { label: "Companies", value: "105", note: "risks + figures joined" },
];

const figures = [
  { item: "Revenue", before: "$416.16B", after: "$478.83B", change: "+15.1%" },
  { item: "Operating income", before: "$133.05B", after: "$158.06B", change: "+18.8%" },
  { item: "Net income", before: "$112.01B", after: "$132.18B", change: "+18.0%" },
  { item: "Cash from operations", before: "$111.48B", after: "$145.10B", change: "+30.2%" },
];

export function FilingAnalystPreview({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/40",
        className
      )}
      role="img"
      aria-label="Preview of Apple's filing brief: risk-factor changes next to reported figures"
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface-sunken px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
        </div>
        <div className="ml-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">filing-analyst</span>
          <span className="text-border">/</span>
          <span>Brief · Apple · FY2025 → FY2026</span>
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
        <div className="col-span-2 bg-card p-5">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            <Split className="size-3.5" />
            Risk factors
          </div>
          <p className="mt-3 text-sm text-foreground">1 new · 0 removed · 22 modified · 5 unchanged</p>
          <div className="mt-3 rounded-lg border border-border bg-surface-sunken/60 p-3">
            <Badge variant="outline" className="border-brand/30 text-brand">
              New risk
            </Badge>
            <p className="mt-2 text-xs leading-relaxed text-foreground">
              Issues related to artificial intelligence may result in reputational, competitive and financial harm
              to the Company…
            </p>
            <p className="mt-2 text-[0.7rem] text-muted-foreground">verbatim quote · characters 76,496–81,093</p>
          </div>
        </div>

        <div className="col-span-3 flex flex-col gap-3 bg-card p-5">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Reported figures</p>
          <div className="flex-1 rounded-lg border border-border bg-surface-sunken/60 p-3">
            <div className="grid grid-cols-4 gap-2 border-b border-border pb-2 text-[0.7rem] text-muted-foreground">
              <span>Item</span>
              <span className="text-right">FY2025</span>
              <span className="text-right">FY2026</span>
              <span className="text-right">Change</span>
            </div>
            {figures.map((row) => (
              <div key={row.item} className="grid grid-cols-4 gap-2 py-1.5 text-xs tabular-nums">
                <span className="text-muted-foreground">{row.item}</span>
                <span className="text-right text-foreground">{row.before}</span>
                <span className="text-right text-foreground">{row.after}</span>
                <span className="text-right text-positive">{row.change}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-[0.7rem] text-muted-foreground">
            <BadgeCheck className="size-3.5 text-brand" />
            Each figure cites its XBRL fact id · shown side by side, not as cause and effect
          </div>
        </div>
      </div>
    </div>
  );
}
