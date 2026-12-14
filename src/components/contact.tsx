import { ArrowRight } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { SITE } from "@/content/site";

export function Contact() {
  return (
    <section
      id="contact"
      className="contact-section contact-surface relative isolate overflow-hidden py-[clamp(86px,10.5vw,152px)] text-paper"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[34vw] -right-[14vw] aspect-square w-[min(70vw,900px)] rounded-full border border-paper/15 shadow-[0_0_0_90px_rgba(244,241,232,0.025)]"
      />

      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.85fr)] lg:gap-24">
          <div className="max-w-[680px]">
            <Eyebrow index="05" label="Contact" tone="blue" />
            <h2 className="text-balance font-display text-[clamp(2.85rem,5.3vw,5.5rem)] font-medium leading-[0.93] tracking-[-0.02em] text-paper">
              Have a challenge
              <br />
              <em className="font-medium italic text-lime">worth solving?</em>
            </h2>
            <p className="mt-7 max-w-[43ch] text-[clamp(1rem,1.18vw,1.12rem)] leading-[1.72] text-paper">
              Tell us what you are trying to change. We will come back with a clear next step.
            </p>

            <div className="mt-8 border-t border-paper/25 pt-[22px] md:mt-11">
              <p className="font-mono text-[0.61rem] uppercase leading-[1.5] tracking-[0.13em] text-paper">
                Email us directly
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="group mt-2.5 inline-flex flex-wrap items-center gap-2.5 border-b border-paper/45 pb-1.5 text-[clamp(1.05rem,1.55vw,1.42rem)] font-semibold leading-[1.3] tracking-[-0.01em] text-paper transition-colors hover:border-lime hover:text-lime"
              >
                {SITE.email}
                <ArrowRight
                  aria-hidden="true"
                  className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </a>
            </div>

            <p className="mt-5 flex items-center gap-2.5 font-mono text-[0.61rem] uppercase leading-[1.6] tracking-[0.09em] text-paper">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 shrink-0 rounded-full border border-paper/50 bg-lime shadow-[0_0_0_4px_rgba(217,255,67,0.12)]"
              />
              Open to new conversations
            </p>
          </div>

          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
