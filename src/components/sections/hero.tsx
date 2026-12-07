import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { highlights, siteConfig } from "@/lib/site-data";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* soft brand glow behind the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 mx-auto h-[28rem] max-w-4xl rounded-full bg-primary/15 blur-3xl"
      />
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 pt-20 pb-12 sm:pt-28">
        <div className="flex flex-wrap items-center gap-3">
          {siteConfig.availability && (
            <span className="inline-flex items-center gap-2 rounded-full bg-background/70 px-3 py-1 text-xs font-medium ring-1 ring-foreground/15 backdrop-blur">
              <span className="relative flex size-2">
                <span aria-hidden className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:animate-none" />
                <span aria-hidden className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {siteConfig.availability}
            </span>
          )}
          <span className="text-sm text-muted-foreground">{siteConfig.location}</span>
        </div>

        <div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            {siteConfig.name}
          </h1>
          <p className="mt-3 text-xl font-medium text-primary sm:text-2xl">
            {siteConfig.title}
          </p>
        </div>
        <p className="max-w-2xl text-lg text-muted-foreground">
          {siteConfig.tagline}
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link href="/projects" className={buttonVariants({ size: "lg" })}>
            View projects <ArrowRight className="ml-1 size-4" />
          </Link>
          {siteConfig.bookingUrl && (
            <a
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              Book a call
            </a>
          )}
          {siteConfig.cvUrl && (
            <a
              href={siteConfig.cvUrl}
              download
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              <Download className="mr-1 size-4" /> Download CV
            </a>
          )}
          <a href="#contact" className={buttonVariants({ size: "lg", variant: "ghost" })}>
            Get in touch
          </a>
        </div>
      </div>

      {highlights.length > 0 && (
        <div className="mx-auto w-full max-w-5xl px-6 pb-16">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-border ring-1 ring-border sm:grid-cols-5">
            {highlights.map((h) => (
              <div key={h.label} className="bg-background p-4 last:col-span-2 sm:last:col-span-1">
                <dt className="sr-only">{h.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight">{h.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-muted-foreground">{h.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}
