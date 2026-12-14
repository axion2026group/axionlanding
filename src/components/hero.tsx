import { ArrowDown, ArrowRight } from "lucide-react";

import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pb-[clamp(70px,8vw,112px)] pt-[calc(var(--header-height)+clamp(54px,7vw,96px))]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[24vw] -top-[32vw] -z-10 aspect-square w-[min(72vw,980px)] rounded-full border border-foreground/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[25vw] -right-[8vw] -z-10 h-[48vw] w-[48vw] rounded-full bg-[radial-gradient(circle,rgba(217,255,67,0.26),transparent_66%)]"
      />

      <Container>
        <div className="grid grid-cols-1 items-center gap-11 xl:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)] xl:gap-16">
          <div className="max-w-[720px]">
            <p className="rise mb-5 flex items-center gap-2.5 font-mono text-[0.66rem] font-medium uppercase leading-[1.5] tracking-[0.11em]">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full border border-foreground bg-lime shadow-[0_0_0_4px_rgba(217,255,67,0.25)]"
              />
              AI-native company · Hong Kong
            </p>

            <h1
              className="rise text-balance font-display text-[clamp(3.7rem,15vw,6rem)] font-medium leading-[0.86] tracking-[-0.022em] md:text-[clamp(4.7rem,8vw,8.6rem)]"
              style={{ animationDelay: "60ms" }}
            >
              Intelligence,
              <br />
              <em className="font-medium italic text-accent">made practical.</em>
            </h1>

            <p
              className="rise mt-6 max-w-[57ch] text-[clamp(1.02rem,1.18vw,1.15rem)] leading-[1.72] text-foreground/75 md:mt-8"
              style={{ animationDelay: "140ms" }}
            >
              Axion Group is a new AI company helping ambitious teams turn artificial intelligence
              into useful, dependable systems. Strategy, automation, data and product—designed
              around the problem, built for the real world.
            </p>

            <div
              className="rise mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-10"
              style={{ animationDelay: "220ms" }}
            >
              <Button asChild className="w-full sm:w-auto">
                <a href="#contact">
                  Start a conversation
                  <ArrowRight aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </a>
              </Button>
              <a
                href="#expertise"
                className="group inline-flex items-center gap-2 border-b border-foreground/35 pb-1 text-[0.91rem] font-bold leading-[1.4] transition-colors hover:border-current"
              >
                Explore what we do
                <ArrowDown
                  aria-hidden="true"
                  className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-y-0.5"
                  strokeWidth={1.5}
                />
              </a>
            </div>

            <p
              className="rise mt-8 max-w-[47ch] border-t border-foreground/15 pt-[18px] font-mono text-[0.61rem] uppercase leading-[1.75] tracking-[0.06em] text-muted md:mt-11"
              style={{ animationDelay: "300ms" }}
            >
              Strategy, data, design and engineering — joined up from day one.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="rise relative w-full min-w-0 max-w-[540px] justify-self-center xl:justify-self-end"
            style={{ animationDelay: "180ms" }}
          >
            <div className="signal-card">
              <div className="signal-head">
                <span>AXION / SIGNAL 001</span>
                <span className="signal-status">
                  <i /> HONG KONG
                </span>
              </div>

              <div className="signal-stage">
                <div className="signal-grid-bg" />
                <div className="signal-axes" />
                <svg className="signal-rings" viewBox="0 0 600 600" aria-hidden="true" focusable="false">
                  <defs>
                    <linearGradient id="signal-stroke" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#D9FF43" stopOpacity=".9" />
                      <stop offset=".52" stopColor="#FFFFFF" stopOpacity=".28" />
                      <stop offset="1" stopColor="#2E4BFF" stopOpacity=".85" />
                    </linearGradient>
                  </defs>
                  <circle cx="300" cy="300" r="236" fill="none" stroke="rgba(255,255,255,.12)" />
                  <circle
                    cx="300"
                    cy="300"
                    r="190"
                    fill="none"
                    stroke="url(#signal-stroke)"
                    strokeWidth="1.4"
                    strokeDasharray="2 11"
                    className="ring-spin"
                  />
                  <ellipse
                    cx="300"
                    cy="300"
                    rx="260"
                    ry="102"
                    fill="none"
                    stroke="rgba(255,255,255,.26)"
                    transform="rotate(-28 300 300)"
                  />
                  <ellipse
                    cx="300"
                    cy="300"
                    rx="250"
                    ry="70"
                    fill="none"
                    stroke="rgba(255,255,255,.15)"
                    transform="rotate(42 300 300)"
                  />
                  <circle cx="300" cy="300" r="210" fill="none" stroke="rgba(217,255,67,.32)" />
                </svg>
                <div className="signal-core" />
                <div className="signal-node signal-node--a" />
                <div className="signal-node signal-node--b" />
                <div className="signal-chip signal-chip--a">
                  <span>01</span>
                  <span>Strategy → System</span>
                </div>
                <div className="signal-chip signal-chip--b">
                  <span>02</span>
                  <span>People → Outcomes</span>
                </div>
              </div>

              <div className="signal-foot">
                <span>AXIS</span>
                <span className="signal-foot-line" />
                <span>ION</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
