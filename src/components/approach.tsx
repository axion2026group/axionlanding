import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { STEPS } from "@/content/site";

export function Approach() {
  return (
    <section
      id="approach"
      className="approach relative isolate bg-surface py-[clamp(86px,10.5vw,152px)]"
    >
      <Container>
        <SectionHeading
          index="03"
          label="How we work"
          title={
            <>
              From first question to{" "}
              <em className="font-medium italic text-accent">working system.</em>
            </>
          }
          intro="A clear, collaborative process that keeps the problem in view at every step."
          className="mb-[clamp(46px,6vw,80px)]"
        />

        <ol className="grid grid-cols-1 gap-x-[clamp(22px,2.8vw,40px)] gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li
              key={step.index}
              className="group border-t border-foreground/20 pt-[18px] transition-colors duration-300 hover:border-foreground"
            >
              <div className="mb-[clamp(34px,4.6vw,62px)] flex items-center justify-between gap-3.5">
                <span className="font-display text-[1.65rem] font-medium leading-none">
                  {step.index}
                </span>
                <span className="text-right font-mono text-[0.6rem] uppercase leading-[1.4] tracking-[0.11em] text-muted">
                  {step.label}
                </span>
              </div>
              <h3 className="font-display text-[clamp(2rem,2.7vw,2.65rem)] font-medium leading-[0.98] tracking-[-0.015em]">
                {step.title}
              </h3>
              <p className="mt-4 max-w-[31ch] text-[0.94rem] leading-[1.72] text-muted">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
