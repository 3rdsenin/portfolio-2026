import { BadgeCheck } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { certifications } from "@/lib/site-data";

export function Certifications() {
  if (certifications.length === 0) return null;

  return (
    <section id="certifications" className="mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-16">
      <SectionHeading eyebrow="Credentials" title="Certifications" />
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) => (
          <li
            key={cert}
            className="flex items-start gap-3 rounded-xl bg-card p-4 text-sm ring-1 ring-foreground/10"
          >
            <BadgeCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>{cert}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
