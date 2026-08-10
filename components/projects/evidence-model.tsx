import { ArrowRight } from "lucide-react";

interface EvidenceModelProps {
  steps: string[];
  note?: string;
  intro?: string;
}

export function EvidenceModel({ steps, note, intro }: EvidenceModelProps) {
  return (
    <div>
      {intro && <p className="max-w-2xl text-muted-foreground">{intro}</p>}

      <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-0">
        {steps.map((step, index) => (
          <div
            key={step}
            className="flex flex-1 flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-0"
          >
            <div className="flex-1 rounded-lg border border-border bg-card px-4 py-3 text-center text-sm font-medium text-foreground">
              {step}
            </div>
            {index < steps.length - 1 && (
              <div className="flex items-center justify-center py-1 sm:w-8 sm:py-0">
                <ArrowRight
                  className="hidden size-4 text-muted-foreground/50 sm:block"
                  strokeWidth={1.5}
                />
                <ArrowRight
                  className="size-4 rotate-90 text-muted-foreground/50 sm:hidden"
                  strokeWidth={1.5}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {note && (
        <div className="mt-8 rounded-lg border border-border bg-secondary/40 p-4 text-sm leading-relaxed text-muted-foreground">
          {note}
        </div>
      )}
    </div>
  );
}
