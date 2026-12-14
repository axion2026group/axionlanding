"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Brand } from "@/components/brand";
import { Container } from "@/components/container";
import { MobileNav } from "@/components/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { NAVIGATION } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 h-[var(--header-height)] border-b transition-colors duration-300",
        scrolled
          ? "border-foreground/10 bg-background/85 backdrop-blur-xl"
          : "border-transparent",
      )}
    >
      <Container className="flex h-full items-center justify-between gap-6">
        <Brand />

        <nav aria-label="Primary" className="ml-auto hidden items-center gap-8 lg:flex">
          {NAVIGATION.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className="relative py-2 text-[0.86rem] font-semibold leading-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
          <ThemeToggle />
          <Button asChild variant="accent" size="sm" className="hidden md:inline-flex">
            <Link href="/#contact" prefetch={false}>
              Let&apos;s talk
            </Link>
          </Button>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
