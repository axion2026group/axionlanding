"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";

import { PRIVACY_PARAGRAPHS, SITE } from "@/content/site";

export function PrivacyDialog() {
  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          className="text-left text-[0.86rem] leading-[1.6] text-paper/80 transition-colors hover:text-lime"
        >
          Privacy notice
        </button>
      </DialogPrimitive.Trigger>

      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="dialog-overlay" />
        <DialogPrimitive.Content className="dialog-content dialog-panel paper-scope max-h-[min(90vh,760px)] w-[min(calc(100vw-32px),640px)] overflow-auto rounded-3xl bg-paper p-0 text-ink shadow-dialog">
          <DialogPrimitive.Title className="sr-only">Privacy notice</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            How Axion Group Limited handles information submitted through this website.
          </DialogPrimitive.Description>

          <div className="p-6 sm:p-10">
            <div className="mb-5 flex items-center justify-between gap-5">
              <p className="font-mono text-[0.59rem] font-medium uppercase tracking-[0.13em] text-muted">
                Privacy
              </p>
              <DialogPrimitive.Close asChild>
                <button
                  type="button"
                  aria-label="Close"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </DialogPrimitive.Close>
            </div>

            <h2 className="mb-6 font-display text-[clamp(2.4rem,5vw,3.4rem)] font-medium leading-none tracking-[-0.02em] text-ink">
              Privacy notice
            </h2>

            <div className="space-y-3.5 text-[0.94rem] leading-[1.75] text-ink/80">
              {PRIVACY_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>
                You may ask us to provide, correct or delete the information you have sent us
                by emailing{" "}
                <a
                  href={`mailto:${SITE.email}`}
                  className="border-b border-current transition-colors hover:text-blue"
                >
                  {SITE.email}
                </a>
                .
              </p>
              <p>If this notice changes, we will update it on this page.</p>
            </div>

            <p className="mt-6 font-mono text-[0.58rem] uppercase leading-[1.6] tracking-[0.1em] text-muted">
              Last updated: 14 December 2026.
            </p>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
