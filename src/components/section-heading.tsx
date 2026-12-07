export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 text-muted-foreground">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

// Full-width background band; the section inside keeps its own max width.
export function Band({
  tinted = false,
  children,
}: {
  tinted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={tinted ? "border-y border-border/60 bg-muted/40" : undefined}>
      {children}
    </div>
  );
}
