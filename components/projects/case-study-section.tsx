import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface CaseStudySectionProps {
  eyebrow?: string;
  title: string;
  muted?: boolean;
  children: ReactNode;
}

export function CaseStudySection({ eyebrow, title, muted, children }: CaseStudySectionProps) {
  return (
    <section className={cn("border-t border-border", muted && "bg-surface-sunken/40")}>
      <div className="container-page py-16 sm:py-20">
        <div className="max-w-2xl">
          {eyebrow && (
            <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">{eyebrow}</p>
          )}
          <h2
            className={cn(
              "text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl",
              eyebrow && "mt-3"
            )}
          >
            {title}
          </h2>
        </div>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
