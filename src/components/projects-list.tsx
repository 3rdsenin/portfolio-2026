"use client";

import Link from "next/link";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  caseStudies,
  projectCategories,
  type ProjectCategory,
} from "@/lib/projects-data";

type Filter = "all" | ProjectCategory;

export function ProjectsList() {
  const [filter, setFilter] = useState<Filter>("all");
  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    ...projectCategories.filter((c) =>
      caseStudies.some((p) => p.categories.includes(c.id)),
    ),
  ];
  const shown =
    filter === "all"
      ? caseStudies
      : caseStudies.filter((p) => p.categories.includes(filter));

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={buttonVariants({
              size: "sm",
              variant: filter === f.id ? "default" : "outline",
            })}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-4">
        {shown.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}`}>
            <Card className="transition-colors hover:bg-muted/50">
              <CardHeader>
                <CardTitle className="text-lg">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <p className="text-sm text-muted-foreground">{project.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
