import { Band } from "@/components/section-heading";
import { About } from "@/components/sections/about";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { Testimonials } from "@/components/sections/testimonials";

// Order: proof first (hero numbers, case studies), then the story, then
// skills/credentials, then how to work together. Education sits inside About.
export default function Home() {
  return (
    <>
      <Hero />
      <Band tinted>
        <FeaturedWork />
      </Band>
      <About />
      <Band tinted>
        <Experience />
      </Band>
      <Skills />
      <Band tinted>
        <Certifications />
      </Band>
      <Services />
      <Testimonials />
      <Contact />
    </>
  );
}
