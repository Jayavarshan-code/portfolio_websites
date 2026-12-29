import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";

interface CaseStudyHeroProps {
  title: string;
  subtitle: string;
  tags: string[];
  /** Links shown under the subtitle (code, paper, demo). */
  actions?: ReactNode;
  children?: ReactNode;
}

export function CaseStudyHero({ title, subtitle, tags, actions, children }: CaseStudyHeroProps) {
  return (
    <section className="border-b border-border">
      <div className="container-page py-16 sm:py-20">
        <div className="max-w-3xl">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
          <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-balance text-lg text-muted-foreground">{subtitle}</p>
          {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {children && <div className="mt-12">{children}</div>}
      </div>
    </section>
  );
}
