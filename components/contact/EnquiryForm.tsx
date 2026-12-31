"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { EnquiryField } from "@/lib/catalog/enquiry";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

const ADVICE = "I need advice";
const control =
  "mt-2 block w-full border-[1.5px] border-border-glass-hover bg-bg-card px-4 text-[1.0625rem] font-normal text-text-primary placeholder:text-text-muted transition-colors hover:border-text-secondary focus-visible:border-brand focus-visible:outline-offset-0 aria-invalid:border-danger";
const label = "block font-[650] text-text-primary";

/** The request of a client. What was typed stays in the form until the server has it. */
export function EnquiryForm({ services, chosen }: { services: string[]; chosen: string }) {
  const [state, setState] = useState<"writing" | "sending" | "sent">("writing");
  const [problem, setProblem] = useState<{ text: string; field?: EnquiryField } | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (state === "sent") thanks.current?.focus();
  }, [state]);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    setProblem(null);
    const body = JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)));
    try {
      const res = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body });
      if (res.ok) {
        setState("sent");
        return;
      }
      const answer: { error?: string; field?: EnquiryField } = await res.json().catch(() => ({}));
      setProblem({ text: answer.error ?? `Your request was not sent. Try again, or write to ${CONTACT_EMAIL}.`, field: answer.field });
      if (answer.field) (form.current?.elements.namedItem(answer.field) as HTMLElement | null)?.focus();
    } catch {
      setProblem({ text: `We could not reach the server. Check your connection and try again, or write to ${CONTACT_EMAIL}.` });
    }
    setState("writing");
  }

  if (state === "sent") {
    return (
      <div className="cut bg-bg-secondary px-6 pt-9 pb-20 [--c:64px] md:px-10 md:pt-12 md:[--c:96px]">
        <h2 ref={thanks} tabIndex={-1} className="display display-2 outline-none!">
          Your request is with us
        </h2>
        <p className="lede mt-4">Thank you. Our team will review it and contact you on the email address or number you gave.</p>
      </div>
    );
  }

  /** Marks the field that needs another look, and joins the message to it. */
  const field = (name: EnquiryField) => (problem?.field === name ? { "aria-invalid": true, "aria-describedby": "problem" } : {});

  return (
    <form ref={form} onSubmit={send} noValidate className="grid min-w-0 gap-6">
      <fieldset>
        <legend className={label}>Which service are you interested in?</legend>
        <div className="mt-2.5 flex flex-wrap gap-2.5">
          {[...services, ADVICE].map((service) => (
            <label
              key={service}
              className="relative cursor-pointer border-[1.5px] border-border-glass-hover px-4 py-2.5 text-[0.96875rem] font-semibold text-text-primary transition-colors hover:border-text-primary has-checked:border-text-primary has-checked:bg-text-primary has-checked:text-bg-primary has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus)"
            >
              <input type="radio" name="service" value={service} defaultChecked={service === chosen} className="absolute inset-0 cursor-pointer opacity-0" />
              {service}
            </label>
          ))}
        </div>
      </fieldset>
      <label className={label}>
        Tell us about your project
        <textarea name="message" rows={6} maxLength={5000} required placeholder="Your goals, the people who will use it, and any deadline we should know about" className={cn(control, "py-3.5 leading-normal")} {...field("message")} />
      </label>
      <label className={label}>
        Full name
        <input name="name" type="text" autoComplete="name" maxLength={120} required className={cn(control, "h-[52px]")} {...field("name")} />
      </label>
      <label className={label}>
        Email or WhatsApp number
        <input name="contact" type="text" autoComplete="email" maxLength={160} required className={cn(control, "h-[52px]")} {...field("contact")} />
        <span className="mt-1.5 block text-sm font-normal text-text-muted">We only use this to respond to your request.</span>
      </label>
      <label className={label}>
        Estimated budget (optional)
        <input name="budget" type="text" maxLength={120} placeholder="A range is enough" className={cn(control, "h-[52px]")} />
      </label>

      {/* People never see or reach this field. A robot fills it in, and its request is thrown away. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p id="problem" role="alert" className={cn(problem ? "border-[1.5px] border-danger px-4 py-3 text-danger" : "hidden")}>
        {problem?.text}
      </p>
      <Button type="submit" size="lg" disabled={state === "sending"} className="justify-self-start">
        {state === "sending" ? "Sending…" : "Send request"}
      </Button>
    </form>
  );
}
