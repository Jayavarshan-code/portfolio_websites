import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { HeroVisual } from "@/components/home/hero-visual";
import { cn } from "@/lib/utils";

const capabilities = [
  "Data Engineering",
  "Analytics",
  "AI",
  "RAG",
  "AI Evaluation",
  "Agentic Workflows",
  "Business Automation",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_10%,transparent_70%)]"
        aria-hidden="true"
      />
      <div className="container-page relative py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <p className="animate-in fade-in slide-in-from-bottom-2 text-xs font-medium tracking-[0.2em] text-brand uppercase duration-700">
            AI • Data • Automation
          </p>
          <h1 className="animate-in fade-in slide-in-from-bottom-3 mt-5 text-balance text-4xl font-semibold tracking-tight text-foreground duration-700 sm:text-5xl lg:text-6xl">
            I build intelligent systems for complex business workflows.
          </h1>
          <p className="animate-in fade-in slide-in-from-bottom-4 mx-auto mt-6 max-w-2xl text-balance text-base text-muted-foreground duration-700 sm:text-lg">
            I combine data engineering, analytics, AI and automation to turn fragmented
            business processes into intelligent systems that help teams make better
            decisions and work faster.
          </p>

          <div className="animate-in fade-in slide-in-from-bottom-4 mt-10 flex flex-col items-center justify-center gap-3 duration-700 sm:flex-row">
            <Link href="/work" className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}>
              View my work
              <ArrowRight className="size-4" data-icon="inline-end" />
            </Link>
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full sm:w-auto")}
            >
              Let&apos;s work together
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-muted-foreground sm:text-sm">
            {capabilities.map((item, index) => (
              <span key={item} className="flex items-center gap-x-3">
                <span>{item}</span>
                {index < capabilities.length - 1 && (
                  <span className="text-border" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
