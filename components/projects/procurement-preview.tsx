import { BadgeCheck, Wallet } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Pending Approvals", value: "7", note: "awaiting sign-off" },
  { label: "Budget Utilized", value: "68%", note: "this fiscal period" },
  { label: "Open RFQs", value: "3", note: "ready to award" },
  { label: "Invoice Exceptions", value: "2", note: "tolerance mismatch" },
];

const inbox = [
  {
    label: "RFQ #118 — 3 quotes received, ready to award",
    evidence: "MEAT score computed",
    tag: "Ready",
  },
  {
    label: "Invoice #4402 — amount exceeds PO by 4%",
    evidence: "3-way match",
    tag: "Exception",
  },
  {
    label: "Vendor Meridian Supplies — sanctions & litigation clear",
    evidence: "Auto-approved",
    tag: "Verified",
  },
];

const budget = [
  { signal: "Department", value: "Operations — Q3" },
  { signal: "Encumbered", value: "$182K" },
  { signal: "Remaining", value: "$68K" },
];

export function ProcurementPreview({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/40",
        className
      )}
      role="img"
      aria-label="Illustrative preview of the Procurement Cloud control center"
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface-sunken px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
        </div>
        <div className="ml-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Procurement Cloud</span>
          <span className="text-border">/</span>
          <span>Control Center — Preview</span>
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
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Procurement inbox — live computed work
          </p>
          <ul className="mt-3 space-y-3">
            {inbox.map((item) => (
              <li key={item.label} className="rounded-lg border border-border bg-surface-sunken/60 p-3">
                <p className="text-sm text-foreground">{item.label}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className={
                      item.tag === "Exception" ? "border-warning/30 text-warning" : "border-brand/30 text-brand"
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
            <Wallet className="size-3.5" />
            Budget encumbrance
          </div>
          <div className="flex-1 space-y-2 rounded-lg border border-border bg-surface-sunken/60 p-3">
            {budget.map((row) => (
              <div key={row.signal} className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{row.signal}</span>
                <span className="font-medium text-foreground">{row.value}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-[0.7rem] text-muted-foreground">
            <BadgeCheck className="size-3.5 text-brand" />
            Grounded in deterministic budget encumbrance
          </div>
        </div>
      </div>
    </div>
  );
}
