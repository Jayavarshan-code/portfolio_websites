import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">{eyebrow}</p>
      )}
      <h2
        className={cn(
          "text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl",
          eyebrow && "mt-3"
        )}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-balance leading-relaxed text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
