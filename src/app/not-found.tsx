import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { Button } from "@/components/ui/button";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found — Axion Group Limited",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden pb-[clamp(5rem,10vw,9rem)] pt-[calc(var(--header-height)+clamp(4rem,10vw,8rem))]">
      <Container>
        <div className="max-w-[760px] rounded-3xl border border-foreground/15 bg-card p-[clamp(24px,5vw,56px)] shadow-card">
          <Eyebrow index="404" label="Page not found" />
          <h1 className="text-balance font-display text-[clamp(3.4rem,9vw,6.8rem)] font-medium leading-[0.88] tracking-[-0.02em]">
            Lost in the{" "}
            <em className="font-medium italic text-accent">signal.</em>
          </h1>
          <p className="mt-6 max-w-[44ch] text-[0.97rem] leading-[1.75] text-muted">
            The page you are looking for has moved or never existed. Let&apos;s get you back to
            something useful.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button asChild>
              <Link href="/#top" prefetch={false}>
                Back to home
                <ArrowRight aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </Link>
            </Button>
            <a
              href={`mailto:${SITE.email}`}
              className="border-b border-foreground/35 pb-1 text-[0.86rem] leading-[1.4] text-foreground/80 transition-colors hover:border-current"
            >
              {SITE.email}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
