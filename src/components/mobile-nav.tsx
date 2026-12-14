"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";

import { Brand } from "@/components/brand";
import { buttonVariants } from "@/components/ui/button";
import { NAVIGATION, SITE } from "@/content/site";
import { cn } from "@/lib/utils";

export function MobileNav() {
  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-foreground transition-colors hover:bg-foreground hover:text-background lg:hidden"
        >
          <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </DialogPrimitive.Trigger>

      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="dialog-overlay" />
        <DialogPrimitive.Content className="sheet-content ink-scope">
          <DialogPrimitive.Title className="sr-only">Site navigation</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            Use the links below to navigate the Axion Group website.
          </DialogPrimitive.Description>

          <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col">
            <div className="flex items-center justify-between gap-6">
              <Brand variant="footer" />
              <DialogPrimitive.Close asChild>
                <button
                  type="button"
                  aria-label="Close menu"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-paper/20 text-paper transition-colors hover:bg-paper hover:text-ink"
                >
                  <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </DialogPrimitive.Close>
            </div>

            <nav aria-label="Mobile navigation" className="mt-10 flex flex-col">
              {NAVIGATION.map((item, index) => (
                <DialogPrimitive.Close asChild key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="group flex items-baseline gap-4 border-b border-paper/15 py-5 font-display text-[clamp(2.5rem,8vw,4.2rem)] font-medium leading-none tracking-[-0.015em] text-paper transition-colors hover:text-lime"
                  >
                    <span className="font-mono text-[0.66rem] font-medium tracking-[0.1em] text-lime">
                      0{index + 1}
                    </span>
                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      {item.label}
                    </span>
                  </Link>
                </DialogPrimitive.Close>
              ))}
            </nav>

            <div className="mt-auto flex flex-col items-start gap-5 pt-12">
              <DialogPrimitive.Close asChild>
                <Link
                  href="/#contact"
                  prefetch={false}
                  className={cn(buttonVariants({ variant: "accent" }), "w-full sm:w-auto")}
                >
                  Let&apos;s talk
                </Link>
              </DialogPrimitive.Close>
              <DialogPrimitive.Close asChild>
                <a
                  href={`mailto:${SITE.email}`}
                  className="border-b border-paper/40 pb-1 text-sm text-paper transition-colors hover:border-lime hover:text-lime"
                >
                  {SITE.email}
                </a>
              </DialogPrimitive.Close>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-paper/55">
                Hong Kong · Est. 2026
              </p>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
