import Link from "next/link";

import { Brand } from "@/components/brand";
import { Container } from "@/components/container";
import { PrivacyDialog } from "@/components/privacy-dialog";
import { ADDRESS_LINES, NAVIGATION, SITE } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer ink-scope relative overflow-hidden bg-ink pt-[clamp(54px,6.5vw,84px)] text-paper">
      <Container>
        <div className="flex flex-col gap-6 border-b border-paper/15 pb-[clamp(34px,4vw,54px)] lg:flex-row lg:items-start lg:justify-between">
          <Brand variant="footer" />
          <p className="max-w-[30ch] text-left font-display text-[clamp(1.45rem,2.2vw,2.05rem)] font-medium leading-[1.14] tracking-[-0.01em] text-balance text-paper/85 lg:text-right">
            Applied AI, built for what is next.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 py-[clamp(36px,4vw,54px)] sm:grid-cols-2 lg:grid-cols-[0.8fr_1.45fr_1fr] lg:gap-20">
          <div>
            <p className="mb-5 font-mono text-[0.59rem] uppercase leading-[1.5] tracking-[0.13em] text-paper/60">
              Explore
            </p>
            <ul className="space-y-2.5">
              {NAVIGATION.slice(0, 3).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="text-[0.86rem] leading-[1.6] text-paper/80 transition-colors hover:text-lime"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:row-start-2 sm:col-span-2 lg:col-span-1 lg:row-start-auto">
            <p className="mb-5 font-mono text-[0.59rem] uppercase leading-[1.5] tracking-[0.13em] text-paper/60">
              Company
            </p>
            <address className="text-[0.85rem] not-italic leading-[1.75] text-paper/75">
              Axion Group Limited
              {ADDRESS_LINES.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="mt-2 inline-block font-mono text-[0.62rem] leading-[1.6] text-paper/60">
                Company No. 81878424
              </span>
            </address>
          </div>

          <div>
            <p className="mb-5 font-mono text-[0.59rem] uppercase leading-[1.5] tracking-[0.13em] text-paper/60">
              Contact
            </p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="break-all text-[0.86rem] leading-[1.6] text-paper/80 transition-colors hover:text-lime"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.86rem] leading-[1.6] text-paper/80 transition-colors hover:text-lime"
                >
                  View location
                </a>
              </li>
              <li>
                <PrivacyDialog />
              </li>
            </ul>
          </div>
        </div>

      </Container>

      <div className="footer-wordmark" aria-hidden="true">
        AXION
      </div>

      <Container>
        <div className="flex flex-wrap justify-between gap-x-7 gap-y-2.5 border-t border-paper/10 py-[18px] font-mono text-[0.58rem] leading-[1.7] tracking-[0.025em] text-paper/60">
          <span>© 2026 Axion Group Limited. All rights reserved.</span>
          <span>Hong Kong SAR · Company No. 81878424</span>
          <Link href="/#top" prefetch={false} className="transition-colors hover:text-lime">
            Back to top <span aria-hidden="true">↑</span>
          </Link>
        </div>
      </Container>
    </footer>
  );
}
