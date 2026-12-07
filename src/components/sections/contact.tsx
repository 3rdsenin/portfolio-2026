import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-data";

import { ContactForm } from "./contact-form";

// The form needs RESEND_API_KEY + CONTACT_TO_EMAIL on the server. Without them
// it used to fail on submit (HTTP 503), so show working alternatives instead.
const emailConfigured = Boolean(
  process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL,
);

export function Contact() {
  if (emailConfigured) return <ContactForm />;

  return (
    <section id="contact" className="mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-16">
      <div className="relative isolate overflow-hidden rounded-2xl bg-primary/[0.06] p-8 ring-1 ring-primary/20 sm:p-10">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 -z-10 size-72 rounded-full bg-primary/15 blur-3xl" />
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Contact</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
        Let&rsquo;s talk
      </h2>
      <p className="mt-2 max-w-xl text-muted-foreground">
        Hiring for cloud, infrastructure or product roles, or need help with a
        project? The quickest way to reach me is below.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        {siteConfig.email && (
          <a
            href={`mailto:${siteConfig.email}`}
            className={buttonVariants({ size: "lg" })}
          >
            Email me
          </a>
        )}
        <a
          href={siteConfig.social.linkedin}
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({
            size: "lg",
            variant: siteConfig.email ? "outline" : "default",
          })}
        >
          Message me on LinkedIn
        </a>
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
            Download CV
          </a>
        )}
        <a
          href={siteConfig.social.github}
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({ size: "lg", variant: "ghost" })}
        >
          GitHub
        </a>
      </div>
      </div>
    </section>
  );
}
