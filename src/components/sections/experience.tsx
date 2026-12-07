import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/lib/site-data";

export function Experience() {
  return (
    <section id="experience" className="mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-16">
      <SectionHeading eyebrow="Career" title="Experience" />
      <ol className="mt-8 border-l border-border">
        {experience.map((item) => (
          <li key={`${item.role}-${item.organization}`} className="relative pb-8 pl-6 last:pb-0">
            <span
              aria-hidden
              className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-primary ring-4 ring-background"
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-semibold">
                {item.role}{" "}
                <span className="font-normal text-muted-foreground">· {item.organization}</span>
              </h3>
              <span className="shrink-0 text-sm text-muted-foreground tabular-nums">{item.period}</span>
            </div>
            <p className="mt-2 max-w-3xl text-sm text-muted-foreground">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
