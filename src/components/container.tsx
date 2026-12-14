import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1384px] px-[clamp(20px,4vw,52px)]", className)}>
      {children}
    </div>
  );
}
