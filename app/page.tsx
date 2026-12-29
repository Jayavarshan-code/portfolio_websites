import type { Metadata } from "next";

import { Hero } from "@/components/home/hero";
import { CapabilityGrid } from "@/components/home/capability-grid";
import { FeaturedProject } from "@/components/home/featured-project";
import { LatestWork } from "@/components/home/latest-work";
import { HowIWork } from "@/components/home/how-i-work";
import { Research } from "@/components/home/research";
import { ContactCta } from "@/components/home/contact-cta";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
};

export default function Home() {
  return (
    <>
      <Hero />
      <CapabilityGrid />
      <LatestWork />
      <FeaturedProject />
      <HowIWork />
      <Research />
      <ContactCta />
    </>
  );
}
