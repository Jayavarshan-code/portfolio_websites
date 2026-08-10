import { Check, X } from "lucide-react";

interface TrustBoundaryListProps {
  canDo: string[];
  cannotDo: string[];
}

export function TrustBoundaryList({ canDo, cannotDo }: TrustBoundaryListProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="rounded-xl border border-border bg-card p-5">
        <p className="text-xs font-medium tracking-widest text-positive uppercase">The AI can</p>
        <ul className="mt-3 space-y-2.5">
          {canDo.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-foreground">
              <Check className="mt-0.5 size-4 shrink-0 text-positive" strokeWidth={2} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-border bg-card p-5">
        <p className="text-xs font-medium tracking-widest text-destructive uppercase">The AI cannot</p>
        <ul className="mt-3 space-y-2.5">
          {cannotDo.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-foreground">
              <X className="mt-0.5 size-4 shrink-0 text-destructive" strokeWidth={2} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
