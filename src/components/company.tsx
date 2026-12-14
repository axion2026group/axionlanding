import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { Button } from "@/components/ui/button";
import { COMPANY_FACTS, SITE } from "@/content/site";
import { cn } from "@/lib/utils";

export function Company() {
  return (
    <section id="company" className="company relative isolate py-[clamp(86px,10.5vw,152px)]">
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(400px,1.12fr)] lg:gap-24">
          <div>
            <Eyebrow index="04" label="Company" />
            <h2 className="text-balance font-display text-[clamp(2.7rem,5.1vw,5.15rem)] font-medium leading-[0.93] tracking-[-0.02em]">
              Registered in Hong Kong.
              <br />
              <em className="font-medium italic text-accent">Built for the world.</em>
            </h2>
            <p className="mt-7 max-w-[46ch] text-[clamp(1rem,1.13vw,1.08rem)] leading-[1.72] text-foreground/75">
              Axion Group Limited is a limited company incorporated under the Companies Ordinance
              (Chapter 622) of the Laws of Hong Kong. Our registered office is in Causeway Bay,
              Hong Kong.
            </p>
            <p className="mt-[18px] max-w-[49ch] text-[0.79rem] leading-[1.68] text-muted">
              Company details below are shown as recorded in our Certificate of Incorporation and
              Business Registration Certificate.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button asChild variant="outline">
                <a href={SITE.registryUrl} target="_blank" rel="noopener noreferrer">
                  Company search
                  <ArrowUpRight aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </a>
              </Button>
              <a
                href={SITE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 border-b border-foreground/35 pb-1 text-[0.91rem] font-bold leading-[1.4] transition-colors hover:border-current"
              >
                View location
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </a>
            </div>
          </div>

          <aside
            aria-labelledby="company-record-title"
            className="company-card company-card-surface ink-scope relative overflow-hidden rounded-4xl p-[clamp(24px,3vw,40px)] text-paper shadow-signal ring-1 ring-white/10"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 40 40"
              fill="none"
              className="pointer-events-none absolute -bottom-20 -right-16 h-[330px] w-[330px] text-paper/[0.06]"
            >
              <circle cx="20" cy="20" r="19" stroke="currentColor" strokeWidth=".5" />
              <path d="M20 5v30M5 20h30" stroke="currentColor" strokeWidth=".5" />
              <circle cx="20" cy="20" r="8.25" stroke="currentColor" strokeWidth=".5" />
              <circle cx="20" cy="20" r="3.4" stroke="currentColor" strokeWidth=".5" />
            </svg>

            <div className="relative z-[1] flex items-center justify-between gap-4 border-b border-paper/15 pb-5">
              <h3
                id="company-record-title"
                className="font-mono text-[0.61rem] font-medium uppercase leading-[1.5] tracking-[0.14em] text-paper/60"
              >
                Corporate record
              </h3>
              <span className="inline-flex flex-none items-center gap-1.5 rounded-full border border-lime/30 px-2.5 py-1.5 font-mono text-[0.57rem] uppercase leading-[1.2] tracking-[0.08em] text-lime">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-lime" />
                Hong Kong
              </span>
            </div>

            <dl className="relative z-[1] grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {COMPANY_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className={cn(
                    "border-b border-paper/10 py-[18px]",
                    fact.wide && "sm:col-span-2",
                  )}
                >
                  <dt className="mb-2 font-mono text-[0.57rem] font-normal uppercase leading-[1.5] tracking-[0.11em] text-paper/55">
                    {fact.label}
                  </dt>
                  <dd
                    className={cn(
                      "text-[0.94rem] leading-[1.56] text-paper",
                      fact.mono && "whitespace-nowrap font-mono text-[0.85rem] text-lime",
                      fact.value.includes("\n") && "whitespace-pre-line",
                    )}
                  >
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="relative z-[1] mt-6 flex flex-wrap justify-between gap-x-5 gap-y-2 border-t border-paper/15 pt-[18px] font-mono text-[0.54rem] uppercase leading-[1.6] tracking-[0.11em] text-paper/55">
              <span>Axion Group Limited</span>
              <span>Hong Kong · 2026</span>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
