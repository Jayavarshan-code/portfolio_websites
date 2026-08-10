import { BadgeCheck, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Financial Exposure", value: "$420K", note: "illustrative scenario" },
  { label: "Risk Score", value: "0.72", note: "0–1 scale" },
  { label: "EFI (Expected)", value: "$380K", note: "10K simulations" },
  { label: "Opportunity Cost", value: "$60K", note: "in transit" },
];

const queue = [
  {
    label: "Shipment #4821 — ETA delayed, port congestion rising",
    evidence: "H3 risk 0.81 · Beta-updated",
    tag: "High exposure",
  },
  {
    label: "Shipment #4790 — customs duty sensitivity flagged",
    evidence: "HS 8471.30 · point-of-entry check",
    tag: "Review",
  },
  {
    label: "Shipment #4756 — within normal risk tolerance",
    evidence: "H3 risk 0.24",
    tag: "Normal",
  },
];

const decision = [
  { signal: "Scenario compared", value: "Reroute vs. Hold" },
  { signal: "EFI delta", value: "-$85K" },
  { signal: "Compliance", value: "Eligible" },
];

export function FiscalogixPreview({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/40",
        className
      )}
      role="img"
      aria-label="Illustrative preview of the Fiscalogix trade decision control center"
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface-sunken px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
        </div>
        <div className="ml-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Fiscalogix</span>
          <span className="text-border">/</span>
          <span>Trade Decision Control Center — Preview</span>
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
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Shipment risk &amp; exposure</p>
          <ul className="mt-3 space-y-3">
            {queue.map((item) => (
              <li key={item.label} className="rounded-lg border border-border bg-surface-sunken/60 p-3">
                <p className="text-sm text-foreground">{item.label}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className={
                      item.tag === "High exposure"
                        ? "border-warning/30 text-warning"
                        : item.tag === "Review"
                          ? "border-chart-2/40 text-chart-2"
                          : "border-brand/30 text-brand"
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
            <TrendingUp className="size-3.5" />
            Recommended action
          </div>
          <div className="flex-1 space-y-2 rounded-lg border border-border bg-surface-sunken/60 p-3">
            {decision.map((row) => (
              <div key={row.signal} className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{row.signal}</span>
                <span className="font-medium text-foreground">{row.value}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-[0.7rem] text-muted-foreground">
            <BadgeCheck className="size-3.5 text-brand" />
            Grounded in the Universal EFI Engine — illustrative scenario
          </div>
        </div>
      </div>
    </div>
  );
}
