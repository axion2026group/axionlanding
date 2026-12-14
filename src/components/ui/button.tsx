import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border text-center font-semibold leading-none transition-all duration-300 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border-foreground bg-foreground text-background hover:-translate-y-0.5 hover:border-lime hover:bg-lime hover:text-ink",
        accent:
          "border-lime bg-lime text-ink hover:-translate-y-0.5 hover:border-foreground hover:bg-foreground hover:text-background",
        outline:
          "border-foreground/80 bg-transparent text-foreground hover:-translate-y-0.5 hover:border-foreground hover:bg-foreground hover:text-background",
        ghost:
          "border-transparent bg-transparent text-foreground hover:bg-foreground/5",
      },
      size: {
        sm: "h-10 px-4 text-[0.81rem]",
        default: "h-[54px] px-6 text-[0.93rem]",
        lg: "h-14 px-7 text-sm",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
