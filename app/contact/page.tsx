import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Mail, Phone } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a conversation about a business process worth turning into an intelligent system.",
};

const contactMethods = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: siteConfig.links.linkedin,
    icon: ExternalLink,
  },
  {
    label: "GitHub",
    value: "View on GitHub",
    href: siteConfig.links.github,
    icon: ExternalLink,
  },
];

const phoneNumbers = [
  { display: "+91 89038 94648", href: "tel:+918903894648" },
  { display: "+91 86108 59572", href: "tel:+918610859572" },
];

export default function ContactPage() {
  return (
    <div className="container-page py-16 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">Contact</p>
        <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Let&apos;s talk about the workflow you want to fix.
        </h1>
        <p className="mt-6 leading-relaxed text-muted-foreground">
          The best starting point is usually a specific process — something that&apos;s slow,
          manual, hard to trust, or spread across too many spreadsheets. If that sounds
          familiar, reach out and we can figure out whether it&apos;s worth turning into an
          intelligent system.
        </p>

        <Link
          href={`mailto:${siteConfig.email}`}
          className={cn(buttonVariants({ size: "lg" }), "mt-8")}
        >
          Email me
          <Mail className="size-4" />
        </Link>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {contactMethods.map((method) => (
          <a
            key={method.label}
            href={method.href}
            target={method.label === "Email" ? undefined : "_blank"}
            rel={method.label === "Email" ? undefined : "noreferrer noopener"}
            className="group flex flex-col gap-4 rounded-xl border border-border bg-card p-6 transition-colors hover:border-brand/40 hover:bg-secondary/40"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-9 items-center justify-center rounded-md border border-border bg-secondary text-brand">
                <method.icon className="size-4" strokeWidth={1.75} />
              </span>
              <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{method.label}</p>
              <p className="mt-1 text-sm break-all text-muted-foreground">{method.value}</p>
            </div>
          </a>
        ))}

        <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
          <span className="flex size-9 items-center justify-center rounded-md border border-border bg-secondary text-brand">
            <Phone className="size-4" strokeWidth={1.75} />
          </span>
          <div>
            <p className="text-sm font-medium text-foreground">Phone</p>
            <p className="mt-1 text-sm text-muted-foreground">Local firms often prefer a call.</p>
            <div className="mt-3 flex flex-col gap-1.5">
              {phoneNumbers.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-brand hover:underline"
                >
                  {phone.display}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
