import { SectionHeading } from "@/components/shared/section-heading";

const capabilities = [
  {
    number: "01",
    title: "AI Workflow Automation",
    description:
      "Automate repetitive business processes using AI agents, structured workflows and human-in-the-loop controls.",
  },
  {
    number: "02",
    title: "Decision Intelligence",
    description:
      "Turn operational and financial data into systems that identify what changed, why it matters and where teams should act.",
  },
  {
    number: "03",
    title: "Data & Analytics",
    description:
      "Build reliable data pipelines, analytical models, KPI engines and executive decision systems.",
  },
  {
    number: "04",
    title: "Enterprise AI Systems",
    description:
      "Build practical AI applications around real business processes including document intelligence, copilots, contract workflows and procurement operations.",
  },
  {
    number: "05",
    title: "Retrieval-Augmented Generation (RAG)",
    description:
      "Build RAG systems over real documents and tables — vector and keyword search, structured retrieval from tagged financial data, and answers that cite their source or refuse when the evidence isn't there.",
  },
  {
    number: "06",
    title: "AI Evaluation & Reliability",
    description:
      "Measure AI systems before trusting them — held-out test sets, baselines on the same questions, confidence ranges, verifiers that re-check every answer, and failure analysis that shows exactly what breaks.",
  },
];

export function CapabilityGrid() {
  return (
    <section className="border-t border-border">
      <div className="container-page py-20 sm:py-28">
        <SectionHeading
          title="From fragmented processes to intelligent systems."
          description="I work at the intersection of data, business analytics, AI, automation and domain workflows — connecting the pieces that usually stay siloed."
        />

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {capabilities.map((item) => (
            <div
              key={item.number}
              className="flex flex-col gap-4 bg-card p-8 transition-colors hover:bg-secondary/50"
            >
              <span className="font-mono text-sm text-muted-foreground">{item.number}</span>
              <h3 className="text-lg font-medium text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
