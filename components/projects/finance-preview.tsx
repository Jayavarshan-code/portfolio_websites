import { BadgeCheck, MessageSquare, TrendingDown, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const kpis = [
  { label: "Revenue", value: "$128.4K", delta: "+4.2%", trend: "up" as const },
  { label: "EBITDA Margin", value: "18.6%", delta: "+1.1 pt", trend: "up" as const },
  { label: "Cash Conversion Cycle", value: "41 days", delta: "-3 days", trend: "up" as const },
  { label: "AR > 90 days", value: "$62.0K", delta: "+9.8%", trend: "down" as const },
];

const movements = [
  {
    label: "Gross margin moved -1.4 pt vs. prior period",
    evidence: "3 supporting records",
    tag: "Validated movement",
  },
  {
    label: "DSO extended 6 days in the enterprise segment",
    evidence: "AR aging + 2 invoices",
    tag: "Investigation direction",
  },
  {
    label: "Opex variance within 2% of budget",
    evidence: "12 cost center records",
    tag: "Validated movement",
  },
];

export function FinancePreview({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/40",
        className
      )}
      role="img"
      aria-label="Illustrative preview of the Finance Operations Intelligence product interface"
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface-sunken px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
        </div>
        <div className="ml-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Finance Operations Intelligence</span>
          <span className="text-border">/</span>
          <span>Preview</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-card p-4">
            <p className="text-[0.7rem] text-muted-foreground">{kpi.label}</p>
            <p className="mt-1.5 text-lg font-semibold text-foreground">{kpi.value}</p>
            <p
              className={cn(
                "mt-1 flex items-center gap-1 text-xs",
                kpi.trend === "up" ? "text-positive" : "text-warning"
              )}
            >
              {kpi.trend === "up" ? (
                <TrendingUp className="size-3" />
              ) : (
                <TrendingDown className="size-3" />
              )}
              {kpi.delta}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-5">
        <div className="col-span-3 bg-card p-5">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Performance intelligence
          </p>
          <ul className="mt-3 space-y-3">
            {movements.map((movement) => (
              <li
                key={movement.label}
                className="rounded-lg border border-border bg-surface-sunken/60 p-3"
              >
                <p className="text-sm text-foreground">{movement.label}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="border-brand/30 text-brand">
                    {movement.tag}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{movement.evidence}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 flex flex-col gap-3 bg-card p-5">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            <MessageSquare className="size-3.5" />
            CFO commentary
          </div>
          <div className="flex-1 rounded-lg border border-border bg-surface-sunken/60 p-3">
            <p className="text-sm text-muted-foreground">
              Margin compression this period traces to two enterprise accounts with
              extended payment terms. Working capital impact is contained; recommend
              reviewing collection terms for the enterprise segment.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[0.7rem] text-muted-foreground">
            <BadgeCheck className="size-3.5 text-brand" />
            Grounded in the validated Finance Fact Pack
          </div>
        </div>
      </div>
    </div>
  );
}
