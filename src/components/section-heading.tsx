import type { ReactNode } from "react";

import { Eyebrow } from "@/components/eyebrow";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "ink" | "blue";
  className?: string;
  introClassName?: string;
};

export function SectionHeading({
  index,
  label,
  title,
  intro,
  tone = "light",
  className,
  introClassName,
}: SectionHeadingProps) {
  const introColor =
    tone === "light" ? "text-muted" : tone === "blue" ? "text-paper/90" : "text-paper/70";

  return (
    <div
      className={cn(
        "grid grid-cols-1 items-end gap-7 lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.65fr)] lg:gap-24",
        className,
      )}
    >
      <div>
        <Eyebrow index={index} label={label} tone={tone} />
        <h2 className="text-balance font-display text-[clamp(2.75rem,5.6vw,5.65rem)] font-medium leading-[0.93] tracking-[-0.02em]">
          {title}
        </h2>
      </div>
      {intro ? (
        <p
          className={cn(
            "max-w-[44ch] justify-self-start text-[clamp(0.97rem,1.06vw,1.05rem)] leading-[1.72] lg:justify-self-end",
            introColor,
            introClassName,
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
