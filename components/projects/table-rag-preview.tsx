import { BadgeCheck, TableProperties } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Real results and a real answer, from the fin-table-rag README and evaluation files.
const stats = [
  { label: "Clean test", value: "99.1%", note: "785 of 792, never tuned on" },
  { label: "Plain text RAG", value: "12%", note: "811 held-out questions" },
  { label: "Unit errors", value: "0", note: "on the clean test" },
  { label: "Median answer", value: "2.2 s", note: "local qwen3:8b" },
];

const evidence = [
  { field: "XBRL fact", value: "us-gaap:NetIncomeLoss" },
  { field: "Printed", value: "132,175 (scale 10⁶)" },
  { field: "Row", value: "Net income" },
  { field: "Table", value: "Consolidated Statements of Operations" },
];

export function TableRagPreview({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/40",
        className
      )}
      role="img"
      aria-label="Preview of a table-aware answer for Apple's net income, with its cited XBRL fact and verifier result"
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface-sunken px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
        </div>
        <div className="ml-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">fin-table-rag</span>
          <span className="text-border">/</span>
          <span>Table-aware answer</span>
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
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Question</p>
          <p className="mt-2 text-sm text-foreground">How did Apple’s net income change in its latest fiscal year?</p>

          <div className="mt-4 rounded-lg border border-border bg-surface-sunken/60 p-3">
            <p className="text-sm text-foreground">
              Net income was <span className="font-semibold">$132.18 billion</span> for the period ended 2026-09-26,
              versus $112.01 billion for the period ended 2025-09-27 (<span className="text-positive">+18.00%</span>).
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="border-brand/30 text-brand">
                Verifier passed
              </Badge>
              <span className="text-xs text-muted-foreground">cited facts re-read, numbers recomputed</span>
            </div>
          </div>

          <div className="mt-3 rounded-lg border border-dashed border-border p-3">
            <p className="text-xs text-muted-foreground">
              Plain text RAG, typical failure: quotes “7,709” from a table printed in millions and answers 7709 —
              not $7,709,000,000.
            </p>
          </div>
        </div>

        <div className="col-span-2 flex flex-col gap-3 bg-card p-5">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            <TableProperties className="size-3.5" />
            Evidence
          </div>
          <div className="flex-1 space-y-2 rounded-lg border border-border bg-surface-sunken/60 p-3">
            {evidence.map((row) => (
              <div key={row.field} className="flex items-start justify-between gap-3 text-xs">
                <span className="text-muted-foreground">{row.field}</span>
                <span className="text-right font-medium text-foreground">{row.value}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-[0.7rem] text-muted-foreground">
            <BadgeCheck className="size-3.5 text-brand" />
            Dollars and arithmetic computed in code
          </div>
        </div>
      </div>
    </div>
  );
}
