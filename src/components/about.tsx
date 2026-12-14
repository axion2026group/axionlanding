import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { ABOUT_PARAGRAPHS, VALUES } from "@/content/site";

export function About() {
  return (
    <section
      id="about"
      className="about-section ink-scope relative isolate overflow-hidden bg-ink py-[clamp(86px,10.5vw,152px)] text-paper dark:bg-[#11151c]"
    >
      <div aria-hidden="true" className="about-pattern pointer-events-none absolute inset-0 -z-20 opacity-55" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[12%] -top-[24%] -z-10 aspect-square w-[min(72vw,1000px)] rounded-full border border-paper/[0.08]"
      />

      <Container className="relative z-[1]">
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:gap-24">
          <div>
            <Eyebrow index="02" label="Who we are" tone="ink" />
            <h2 className="text-balance font-display text-[clamp(2.75rem,5.6vw,5.65rem)] font-medium leading-[0.93] tracking-[-0.02em]">
              New company.
              <br />
              <em className="font-medium italic text-lime">Serious craft.</em>
            </h2>
          </div>

          <div className="lg:pt-12">
            <p className="max-w-[48ch] text-[clamp(1.08rem,1.35vw,1.2rem)] leading-[1.65] text-paper">
              Axion Group Limited was incorporated in Hong Kong in December 2026. We are building
              an AI company for the long term—curious like a startup, disciplined like an
              enterprise partner.
            </p>
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph} className="mt-[18px] max-w-[48ch] text-[0.98rem] leading-[1.75] text-paper/70">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <figure className="mb-[clamp(46px,5.5vw,74px)] mt-[clamp(58px,7vw,96px)] grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[clamp(16px,3vw,40px)] gap-y-5 border-t border-paper/15 pt-[clamp(28px,3.5vw,44px)]">
          <span
            aria-hidden="true"
            className="row-span-2 font-display text-[clamp(4.5rem,7vw,7.5rem)] font-medium leading-[0.66] text-lime"
          >
            “
          </span>
          <blockquote className="max-w-[25ch] text-balance font-display text-[clamp(1.9rem,3.25vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.012em] text-paper">
            AI should not be a demo. It should become a dependable part of how work gets done.
          </blockquote>
          <figcaption className="font-mono text-[0.61rem] uppercase leading-[1.6] tracking-[0.13em] text-paper/60">
            — Our point of view
          </figcaption>
        </figure>

        <div className="grid grid-cols-1 gap-x-[clamp(22px,3vw,40px)] gap-y-0 md:grid-cols-3">
          {VALUES.map((value) => (
            <article key={value.index} className="border-t border-paper/15 pb-7 pt-[19px] md:pb-0">
              <span className="mb-[clamp(36px,4.5vw,60px)] block font-mono text-[0.61rem] tracking-[0.1em] text-lime">
                {value.index}
              </span>
              <h3 className="text-[1.1rem] font-bold leading-[1.25] tracking-[-0.01em] text-paper">
                {value.title}
              </h3>
              <p className="mt-3 max-w-[34ch] text-[0.92rem] leading-[1.72] text-paper/70">
                {value.text}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
