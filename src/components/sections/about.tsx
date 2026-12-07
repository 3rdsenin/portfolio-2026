import { GraduationCap } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { about, education } from "@/lib/site-data";

export function About() {
  return (
    <section id="about" className="mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-16">
      <SectionHeading eyebrow="About" title={about.heading} />
      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_18rem]">
        <div className="flex flex-col gap-4 text-muted-foreground">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {education.length > 0 && (
          <aside id="education" className="h-fit rounded-xl bg-card p-5 ring-1 ring-foreground/10">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <GraduationCap className="size-4 text-primary" /> Education
            </p>
            {education.map((item) => (
              <div key={`${item.degree}-${item.institution}`} className="mt-3 text-sm">
                <p className="font-medium">{item.degree}</p>
                <p className="text-muted-foreground">{item.institution}</p>
                <p className="text-muted-foreground">
                  {item.period}
                  {item.detail ? ` · ${item.detail}` : ""}
                </p>
              </div>
            ))}
          </aside>
        )}
      </div>
    </section>
  );
}
