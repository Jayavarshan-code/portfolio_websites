import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { EvidenceModel } from "@/components/projects/evidence-model";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "Jayavarshan Kuppusamy — Business Analytics professional and AI automation builder turning business problems into measurable outcomes through data, AI and automation.",
};

const whatIBuild = [
  {
    number: "01",
    title: "Analytics & Decision Intelligence",
    description:
      "Financial and operational analytics systems that transform raw business data into actionable insights — from KPI frameworks and financial analysis to automated reporting and decision-support dashboards.",
  },
  {
    number: "02",
    title: "AI & Workflow Automation",
    description:
      "Intelligent workflows that can ingest unstructured information, extract and validate data, apply business rules, make controlled decisions, and either execute an action or route the case to the right person.",
  },
  {
    number: "03",
    title: "Enterprise AI Systems",
    description:
      "AI systems for functions such as finance, procurement, legal operations, and other business processes where automation needs to be reliable, explainable, and connected to real operational outcomes.",
  },
  {
    number: "04",
    title: "RAG & AI Evaluation",
    description:
      "Retrieval-augmented systems over documents and financial tables that cite their evidence, measured against baselines on held-out questions with confidence ranges — so accuracy is a number, not an impression.",
  },
];

const credentials = [
  {
    credential: "MBA, Business Analytics",
    detail: "Finance, business analytics, financial modelling and decision-making.",
  },
  {
    credential: "BE, Computer Science & Engineering",
    detail: "Python, SQL, data engineering, cloud platforms, APIs and automation.",
  },
];

export default function AboutPage() {
  return (
    <div className="container-page py-16 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">About me</p>
        <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          I build intelligent systems that turn business problems into measurable outcomes.
        </h1>
        <p className="mt-6 leading-relaxed text-muted-foreground">
          I&apos;m Jayavarshan Kuppusamy, a Business Analytics professional and AI automation
          builder with an engineering background and an MBA in Business Analytics.
        </p>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          My work sits at the intersection of business, data, finance, and artificial
          intelligence. I enjoy taking complex operational problems — scattered data,
          repetitive processes, manual reporting, document-heavy workflows — and turning them
          into systems that can understand information, make evidence-based decisions,
          automate routine work, and keep humans in control when judgment is required.
        </p>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          My approach isn&apos;t about adding AI for the sake of AI. I focus on identifying
          where technology can create genuine business value: reducing manual effort,
          improving decision-making, increasing process visibility, and building workflows
          that are reliable enough to operate in real business environments.
        </p>
      </div>

      <Separator className="my-16" />

      <div>
        <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">What I build</p>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
          My projects span four connected areas.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {whatIBuild.map((item) => (
            <div key={item.number} className="flex flex-col gap-3 bg-card p-6">
              <span className="font-mono text-sm text-muted-foreground">{item.number}</span>
              <h3 className="text-base font-medium text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      <Separator className="my-16" />

      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">
          My technical foundation
        </p>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          My engineering background spans Python, SQL, data engineering, cloud platforms,
          APIs, automation, and modern AI systems — including retrieval-augmented generation
          (RAG), local LLM serving and the evaluation of AI systems — while my MBA has strengthened my
          understanding of finance, business analytics, financial modelling, and
          decision-making.
        </p>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          This combination allows me to approach a problem from both sides:
        </p>

        <div className="mt-6 space-y-3 rounded-xl border border-border bg-card p-6">
          <p className="text-base font-medium text-foreground">
            What does the business actually need?
          </p>
          <p className="text-sm text-muted-foreground">and</p>
          <p className="text-base font-medium text-foreground">
            How do we engineer a system that can reliably deliver it?
          </p>
        </div>

        <ul className="mt-8 space-y-4">
          {credentials.map((item) => (
            <li key={item.credential} className="flex gap-3">
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-secondary text-brand">
                <GraduationCap className="size-4" strokeWidth={1.75} />
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">{item.credential}</p>
                <p className="text-sm text-muted-foreground">{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Separator className="my-16" />

      <div>
        <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">
          How I approach AI
        </p>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
          I believe the strongest enterprise AI systems aren&apos;t simply chatbots. They are
          systems where:
        </p>

        <div className="mt-8">
          <EvidenceModel
            steps={["Data", "Intelligence", "Decision", "Action", "Audit"]}
            note="AI can interpret information and handle ambiguity, while deterministic logic, business rules, validation, and human oversight provide the necessary control. That philosophy shapes the systems I build and the way I approach client problems."
          />
        </div>
      </div>

      <Separator className="my-16" />

      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">
          Beyond the technology
        </p>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          I&apos;m also interested in the intersection of AI, finance, operations, and
          enterprise software, and I continuously experiment with turning research and
          prototypes into practical products.
        </p>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          My portfolio is therefore less of a collection of isolated projects and more of a
          demonstration of how I approach business problems — from understanding the
          underlying process to designing the data architecture, automation layer, decision
          logic, and user experience.
        </p>
      </div>

      <div className="mt-16 flex flex-col items-start gap-4 rounded-2xl border border-border bg-card p-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-medium text-foreground">Let&apos;s build something useful.</h2>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            If you have a repetitive process, fragmented business data, document-heavy
            workflow, or decision-making problem that could be improved with analytics or AI,
            I&apos;d be interested in understanding the problem and exploring what can
            actually be automated.
          </p>
        </div>
        <Link href="/contact" className={cn(buttonVariants(), "shrink-0")}>
          Start a conversation
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
