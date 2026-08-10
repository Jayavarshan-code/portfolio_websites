import { SectionHeading } from "@/components/shared/section-heading";

const steps = [
  {
    number: "01",
    title: "Understand",
    description: "Map the business process and identify bottlenecks.",
  },
  {
    number: "02",
    title: "Model",
    description: "Define data, decisions, rules and workflows.",
  },
  {
    number: "03",
    title: "Build",
    description: "Develop the data, AI and automation layers.",
  },
  {
    number: "04",
    title: "Validate",
    description: "Test outputs, evidence, edge cases and human controls.",
  },
  {
    number: "05",
    title: "Deploy & Iterate",
    description: "Integrate with existing workflows and continuously improve.",
  },
];

export function HowIWork() {
  return (
    <section className="border-t border-border">
      <div className="container-page py-20 sm:py-28">
        <SectionHeading
          eyebrow="How I work"
          title="From business problem to intelligent system."
        />

        <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6"
            >
              <span className="font-mono text-sm text-brand">{step.number}</span>
              <h3 className="text-base font-medium text-foreground">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
