import Link from "next/link";

import { cn } from "@/lib/utils";

type BrandProps = {
  variant?: "header" | "footer";
  className?: string;
  href?: string;
};

export function Brand({ variant = "header", className, href = "/#top" }: BrandProps) {
  const isFooter = variant === "footer";

  return (
    <Link
      href={href}
      prefetch={false}
      aria-label="Axion Group Limited — home"
      className={cn(
        "brand inline-flex shrink-0 items-center gap-2.5",
        isFooter ? "brand--footer text-paper" : "text-foreground",
        className,
      )}
    >
      <svg
        className={cn("brand-mark h-9 w-9 shrink-0", isFooter && "brand-mark--footer")}
        viewBox="0 0 40 40"
        aria-hidden="true"
        focusable="false"
      >
        <circle className="mark-disc" cx="20" cy="20" r="19" />
        <path className="mark-axis" d="M20 5v30M5 20h30" />
        <circle className="mark-ring" cx="20" cy="20" r="8.25" />
        <circle className="mark-dot" cx="20" cy="20" r="3.4" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[1.02rem] font-extrabold tracking-[0.16em]">AXION</span>
        <span
          className={cn(
            "mt-1.5 font-mono text-[0.5rem] font-medium tracking-[0.17em]",
            isFooter ? "text-paper/60" : "text-muted",
          )}
        >
          GROUP LIMITED
        </span>
      </span>
    </Link>
  );
}
