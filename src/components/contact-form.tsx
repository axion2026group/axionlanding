"use client";

import { ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { SITE } from "@/content/site";
import { cn } from "@/lib/utils";

const FIELD_LABEL =
  "font-mono text-[0.59rem] font-medium uppercase leading-[1.55] tracking-[0.11em] text-muted";
const FIELD_INPUT =
  "w-full border-0 border-b border-ink/30 bg-transparent px-0 pb-2.5 pt-2 text-[0.98rem] leading-[1.5] text-ink placeholder:text-ink/60 transition-colors focus:border-ink";

export function ContactForm() {
  const [statusVisible, setStatusVisible] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Website enquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      "Message:",
      message,
    ].join("\n");

    setStatusVisible(true);
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      action={`mailto:${SITE.email}`}
      method="post"
      encType="text/plain"
      className="contact-form paper-scope flex w-full max-w-[680px] flex-col gap-[22px] rounded-4xl bg-paper p-[clamp(24px,3.1vw,40px)] text-ink shadow-[0_40px_80px_-30px_rgba(7,10,50,0.65)]"
    >
      <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-2">
          <label htmlFor="contact-name" className={FIELD_LABEL}>
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Name"
            className={FIELD_INPUT}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <label htmlFor="contact-email" className={FIELD_LABEL}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            placeholder="you@company.com"
            className={FIELD_INPUT}
          />
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-2">
        <label htmlFor="contact-message" className={FIELD_LABEL}>
          What would you like to explore?
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder="A workflow to automate, a product idea, a question..."
          aria-describedby="contact-form-note"
          className={cn(FIELD_INPUT, "min-h-[108px] resize-y")}
        />
      </div>

      <Button type="submit" size="lg" className="mt-0.5 w-full justify-between">
        Prepare email
        <ArrowRight aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.5} />
      </Button>

      <p id="contact-form-note" className="text-[0.72rem] leading-[1.65] text-muted">
        This opens your email app with your message ready to send. Nothing is stored on this
        site.
      </p>

      <p
        role="status"
        aria-live="polite"
        className={cn(
          "rounded-[10px] border border-[#23a050]/25 bg-[#23a050]/10 px-3 py-2.5 text-[0.76rem] leading-[1.6] text-[#186a34]",
          statusVisible ? "block" : "hidden",
        )}
      >
        {statusVisible
          ? "Your email app should now open. Review the message and send it when ready."
          : ""}
      </p>
    </form>
  );
}
