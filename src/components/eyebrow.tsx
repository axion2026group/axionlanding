import { cn } from "@/lib/utils";

type EyebrowProps = {
  index?: string;
  label: string;
  tone?: "light" | "ink" | "blue";
  className?: string;
};

export function Eyebrow({ index, label, tone = "light", className }: EyebrowProps) {
  const labelColor =
    tone === "light" ? "text-muted" : tone === "blue" ? "text-paper" : "text-paper/60";
  const indexColor = tone === "light" ? "text-foreground" : "text-lime";

  return (
    <p
      className={cn(
        "mb-5 flex flex-wrap items-center gap-3 font-mono text-[0.68rem] font-medium uppercase leading-normal tracking-[0.16em]",
        labelColor,
        className,
      )}
    >
      {index ? (
        <>
          <span className={indexColor}>{index}</span>
          <span aria-hidden="true" className="h-px w-7 bg-current opacity-40" />
        </>
      ) : null}
      <span>{label}</span>
    </p>
  );
}
