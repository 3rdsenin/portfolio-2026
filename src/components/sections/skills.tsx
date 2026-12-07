import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { skills } from "@/lib/site-data";

export function Skills() {
  return (
    <section id="skills" className="mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-16">
      <SectionHeading eyebrow="Toolbox" title="Skills" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.category} className="rounded-xl bg-card p-5 ring-1 ring-foreground/10">
            <h3 className="text-sm font-semibold">{group.category}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Badge key={item} variant="secondary">
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
