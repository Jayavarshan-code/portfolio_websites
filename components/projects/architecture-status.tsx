interface ArchitectureStatusProps {
  current: string[];
  extensible: string[];
  currentLabel?: string;
  extensibleLabel?: string;
}

export function ArchitectureStatus({
  current,
  extensible,
  currentLabel = "Current MVP",
  extensibleLabel = "Architecture ready for extension",
}: ArchitectureStatusProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="rounded-xl border border-border bg-card p-5">
        <p className="text-xs font-medium tracking-widest text-foreground uppercase">{currentLabel}</p>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
          {current.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-brand" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-dashed border-border p-5">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          {extensibleLabel}
        </p>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
          {extensible.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-2 size-1 shrink-0 rounded-full border border-muted-foreground" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
