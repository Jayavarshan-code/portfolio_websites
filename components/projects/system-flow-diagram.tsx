import { ArrowDown } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ArchitectureStageGroup } from "@/types/project";

interface SystemFlowDiagramProps {
  sources: string[];
  sourcesLabel?: string;
  stages: ArchitectureStageGroup[];
  boundaryLabel?: string;
  businessApplication: string[];
  boundaryNote: string;
}

function ChipRow({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function StageCard({ stage }: { stage: ArchitectureStageGroup }) {
  return (
    <div
      className={cn(
        "w-full max-w-lg rounded-lg border px-4 py-3",
        stage.tone === "ai" ? "border-chart-2/40 bg-chart-2/10" : "border-brand/30 bg-brand/10"
      )}
    >
      <p className="text-center text-sm font-medium text-foreground">{stage.label}</p>
      {stage.items && stage.items.length > 0 && (
        <div className="mt-2 flex flex-wrap justify-center gap-1.5">
          {stage.items.map((item) => (
            <span
              key={item}
              className="rounded-full bg-background/60 px-2 py-0.5 text-[0.7rem] text-muted-foreground"
            >
              {item}
            </span>
          ))}
        </div>
      )}
      {stage.secondaryItems && stage.secondaryItems.length > 0 && (
        <p className="mt-2 text-center text-[0.65rem] text-muted-foreground/70">
          {stage.secondaryItems.join(" · ")}
        </p>
      )}
    </div>
  );
}

function Connector() {
  return <ArrowDown className="my-2 size-4 shrink-0 text-muted-foreground/60" strokeWidth={1.5} aria-hidden="true" />;
}

function BoundaryDivider({ label }: { label: string }) {
  return (
    <div className="my-1 flex w-full items-center gap-3" aria-hidden="true">
      <span className="h-px flex-1 border-t border-dashed border-border" />
      <span className="min-w-0 max-w-[65%] rounded-full border border-border bg-secondary px-3 py-1 text-center text-[0.6rem] font-semibold tracking-widest text-muted-foreground uppercase">
        {label}
      </span>
      <span className="h-px flex-1 border-t border-dashed border-border" />
    </div>
  );
}

export function SystemFlowDiagram({
  sources,
  sourcesLabel = "Data sources",
  stages,
  boundaryLabel = "Deterministic layer · AI interpretation layer",
  businessApplication,
  boundaryNote,
}: SystemFlowDiagramProps) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center">
      <p className="mb-3 text-center text-xs font-medium tracking-widest text-muted-foreground uppercase">
        {sourcesLabel}
      </p>
      <ChipRow items={sources} />
      <Connector />

      {stages.map((stage, index) => {
        const previousTone = index > 0 ? stages[index - 1].tone : null;
        const toneChanged = previousTone !== null && previousTone !== stage.tone;
        return (
          <div key={stage.label} className="flex w-full flex-col items-center">
            {toneChanged && (
              <>
                <BoundaryDivider label={boundaryLabel} />
                <Connector />
              </>
            )}
            <StageCard stage={stage} />
            <Connector />
          </div>
        );
      })}

      <p className="mb-3 text-center text-xs font-medium tracking-widest text-muted-foreground uppercase">
        Business application
      </p>
      <ChipRow items={businessApplication} />

      <p className="mt-8 max-w-lg text-center text-sm text-muted-foreground">{boundaryNote}</p>
    </div>
  );
}
