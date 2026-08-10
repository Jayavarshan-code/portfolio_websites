import { FlaskConical } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/section-heading";

export function Research() {
  return (
    <section className="border-t border-border">
      <div className="container-page py-20 sm:py-28">
        <SectionHeading eyebrow="Research & thinking" title="Where computation ends and AI begins." />

        <div className="mt-10 rounded-2xl border border-border bg-card p-8 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-md border border-border bg-secondary text-brand">
              <FlaskConical className="size-4" strokeWidth={1.75} />
            </span>
            <Badge variant="outline">Research</Badge>
          </div>

          <h3 className="mt-5 text-xl font-medium text-foreground sm:text-2xl">
            ABVIE — Automated Business Valuation &amp; Intelligence Engine
          </h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
            Ongoing research into deterministic financial computation and AI interpretation —
            specifically, keeping business valuation math inside validated, testable engines
            and using language models only to explain and narrate results, never to calculate
            them. The same principle behind the separation in Finance Operations Intelligence,
            explored as its own line of research.
          </p>
          <p className="mt-6 text-xs text-muted-foreground">Full write-up in progress.</p>
        </div>
      </div>
    </section>
  );
}
