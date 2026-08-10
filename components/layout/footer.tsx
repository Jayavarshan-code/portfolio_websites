import Link from "next/link";

import { siteConfig } from "@/lib/site-config";

const footerNav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const footerSocial = [
  { href: siteConfig.links.linkedin, label: "LinkedIn" },
  { href: siteConfig.links.github, label: "GitHub" },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link href="/" className="text-sm font-semibold tracking-tight text-foreground">
            {siteConfig.name}
          </Link>
          <p className="mt-2 text-sm text-muted-foreground">{siteConfig.tagline}</p>
        </div>

        <nav
          className="flex flex-wrap gap-x-8 gap-y-3 text-sm"
          aria-label="Footer"
        >
          {footerNav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          {footerSocial.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer noopener"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All systems shown are portfolio
            builds unless stated otherwise.
          </p>
        </div>
      </div>
    </footer>
  );
}
