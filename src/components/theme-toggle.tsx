"use client";

import * as SwitchPrimitive from "@radix-ui/react-switch";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  if (!mounted) {
    return (
      <span
        aria-hidden="true"
        className="inline-block h-9 w-16 shrink-0 rounded-full border border-foreground/15 bg-foreground/[0.04]"
      />
    );
  }

  const isDark = resolvedTheme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <SwitchPrimitive.Root
      checked={isDark}
      onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
      aria-label={label}
      title={label}
      className="relative inline-flex h-9 w-16 shrink-0 cursor-pointer items-center rounded-full border border-foreground/15 bg-foreground/[0.06] p-1 transition-colors duration-300 data-[state=checked]:border-paper/20 data-[state=checked]:bg-paper/10"
    >
      <Sun
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-foreground/40"
        strokeWidth={1.75}
      />
      <Moon
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-foreground/40"
        strokeWidth={1.75}
      />
      <SwitchPrimitive.Thumb className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-foreground text-background shadow-sm transition-transform duration-300 data-[state=checked]:translate-x-7 data-[state=checked]:bg-lime data-[state=checked]:text-ink">
        {isDark ? (
          <Moon aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
        ) : (
          <Sun aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
        )}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  );
}
