import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { caseStudies, projectCategories } from "@/lib/projects-data";

const label = (id: string) =>
  projectCategories.find((c) => c.id === id)?.label ?? id;

export function FeaturedWork() {
  if (caseStudies.length === 0) return null;
  const featured = caseStudies.slice(0, 4);

  return (
    <section id="projects" className="mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-16">
      <SectionHeading
        eyebrow="Selected work"
        title="Featured case studies"
        description="Real problems, how I approached them, and what changed."
        action={
          <Link
            href="/projects"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            All {caseStudies.length} projects <ArrowUpRight className="size-4" />
          </Link>
        }
      />
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {featured.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group flex h-full flex-col rounded-xl bg-card p-5 ring-1 ring-foreground/10 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-primary/40 focus-visible:outline-2 focus-visible:outline-primary"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-primary">
                {project.categories.map(label).join(" · ")}
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
              />
            </div>
            <h3 className="mt-3 font-semibold leading-snug">{project.title}</h3>
            <p className="mt-2 flex-1 text-sm text-muted-foreground">
              {project.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.slice(0, 3).map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
