import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { SERVICES } from "@/content/site";

export function Expertise() {
  return (
    <section
      id="expertise"
      className="expertise relative isolate overflow-hidden py-[clamp(86px,10.5vw,152px)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[140px] -top-[180px] -z-10 aspect-square w-[460px] rounded-full border border-foreground/[0.07]"
      />

      <Container>
        <SectionHeading
          index="01"
          label="Expertise"
          title={
            <>
              Four ways we turn AI into{" "}
              <em className="font-medium italic text-accent">advantage.</em>
            </>
          }
          intro="We focus on practical systems, not spectacle. Every engagement starts with the problem and ends with something that works."
          className="mb-[clamp(46px,6vw,80px)]"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {SERVICES.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.index}
                className="group relative flex flex-col justify-between gap-10 overflow-hidden rounded-3xl border border-foreground/10 bg-card p-[clamp(24px,2.7vw,36px)] transition-all duration-500 hover:-translate-y-1 hover:border-foreground/35 hover:shadow-card md:min-h-[335px]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at 100% 0%, rgba(217, 255, 67, 0.42), transparent 39%)",
                  }}
                />

                <div className="relative z-[1] flex items-center justify-between gap-4">
                  <span className="font-mono text-[0.61rem] tracking-[0.08em] text-muted">
                    {service.index}
                  </span>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-foreground transition-colors duration-300 group-hover:border-transparent group-hover:bg-lime group-hover:text-ink">
                    <Icon aria-hidden="true" className="h-7 w-7" strokeWidth={1.25} />
                  </span>
                </div>

                <div className="relative z-[1]">
                  <h3 className="text-[clamp(1.24rem,1.65vw,1.52rem)] font-bold leading-[1.18] tracking-[-0.02em]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[0.96rem] leading-[1.72] text-muted">
                    {service.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-foreground/10 px-2.5 py-1 font-mono text-[0.6rem] uppercase leading-[1.4] tracking-[0.025em] text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
