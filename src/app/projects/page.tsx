import { ProjectsList } from "@/components/projects-list";

export const metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Projects
      </h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Case studies from real work — the problem, the approach, and the
        outcome. This site&rsquo;s own source is on{" "}
        <a
          href="https://github.com/3rdsenin/portfolio-2026"
          target="_blank"
          rel="noreferrer"
          className="text-foreground underline underline-offset-4"
        >
          GitHub
        </a>
        .
      </p>
      <ProjectsList />
    </section>
  );
}
