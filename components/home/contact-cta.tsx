import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ContactCta() {
  return (
    <section className="border-t border-border">
      <div className="container-page py-20 sm:py-28">
        <div className="rounded-2xl border border-border bg-card px-6 py-16 text-center sm:px-12">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Have a business process worth automating?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance leading-relaxed text-muted-foreground">
            If your team spends too much time consolidating data, reviewing documents,
            monitoring workflows or making repetitive decisions, let&apos;s explore whether it
            can be turned into an intelligent system.
          </p>
          <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "mt-8")}>
            Start a conversation
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
