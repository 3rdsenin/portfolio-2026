import { Cloud, GraduationCap, Wrench } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { services } from "@/lib/site-data";

const icons = [Cloud, GraduationCap, Wrench];

export function Services() {
  if (services.length === 0) return null;

  return (
    <section id="services" className="mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-16">
      <SectionHeading eyebrow="Work with me" title="Services" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {services.map((service, i) => {
          const Icon = icons[i % icons.length];
          return (
            <div key={service.title} className="rounded-xl bg-card p-5 ring-1 ring-foreground/10">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon aria-hidden className="size-4" />
              </span>
              <h3 className="mt-4 font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
