"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useLenis } from "@/components/layout/SmoothScroll";
import { buttonClass } from "@/components/ui/Button";
import { ArrowUpRight, Check, Plus } from "@/components/ui/Icons";
import type { ContactErrors, ContactPayload } from "@/lib/contact";
import { cn } from "@/lib/utils";

interface ContactDialogProps {
  services: string[];
  packages: string[];
  /** Shown if sending fails, so nobody is left without a way to reach us. */
  fallbackHref: string;
  fallbackLabel: string;
}

const EMPTY: ContactPayload = { name: "", phone: "", email: "", business: "", services: [], package: "", message: "" };

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "w-full rounded-sm border border-gold/25 bg-ink px-4 text-[16px] text-ivory placeholder:text-muted/70 " +
  "transition-colors duration-hover hover:border-gold/50 focus:border-gold focus:outline-none " +
  "aria-[invalid=true]:border-error";

const chipClass =
  "relative inline-flex h-[44px] cursor-pointer select-none items-center gap-2 rounded-pill border border-gold/25 px-4 " +
  "text-[15px] font-medium text-ivory/80 transition-colors duration-hover hover:border-gold/60 " +
  "has-[:checked]:border-gold has-[:checked]:bg-gold has-[:checked]:text-ink " +
  "has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-light";

/**
 * The "Contact us" form. One copy lives on the page; any element with a
 * data-enquire attribute opens it (the value preselects a pricing package).
 * Without JavaScript those links still go to the contact section.
 */
export function ContactDialog({ services, packages, fallbackHref, fallbackLabel }: ContactDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const firstField = useRef<HTMLInputElement>(null);
  const lenis = useLenis();
  const [form, setForm] = useState<ContactPayload>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const trigger = (event.target as Element).closest?.("[data-enquire]");
      if (!trigger) return;
      event.preventDefault();
      const choice = trigger.getAttribute("data-enquire") ?? "";
      const preset = packages.includes(choice) ? choice : null;
      // Start fresh after a sent message; otherwise keep what they typed.
      if (status === "sent") setForm({ ...EMPTY, package: preset ?? "" });
      else if (preset) setForm((value) => ({ ...value, package: preset }));
      if (status !== "sending") setStatus("idle");
      dialog.current?.showModal();
      setOpen(true);
      requestAnimationFrame(() => firstField.current?.focus());
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [packages, status]);

  // Hold the page still behind the form.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
      lenis?.start();
    };
  }, [open, lenis]);

  function close() {
    dialog.current?.close();
  }

  function update<K extends keyof ContactPayload>(key: K, value: ContactPayload[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function toggleService(service: string) {
    update(
      "services",
      form.services.includes(service) ? form.services.filter((item) => item !== service) : [...form.services, service],
    );
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const local: ContactErrors = {};
    if (form.name.trim().length < 2) local.name = "Please tell us your name.";
    if (form.phone.replace(/\D/g, "").length < 7) local.phone = "Please enter a phone number we can call or WhatsApp.";
    if (Object.keys(local).length > 0) {
      setErrors(local);
      focusFirstError(local);
      return;
    }

    setStatus("sending");
    setMessage("");
    const honeypot = new FormData(event.currentTarget).get("website");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website: honeypot }),
      });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: ContactErrors };
      if (response.ok && result.ok) {
        setStatus("sent");
        setErrors({});
        return;
      }
      if (result.errors) {
        setErrors(result.errors);
        focusFirstError(result.errors);
        setStatus("idle");
        return;
      }
      setMessage(result.error ?? "We couldn’t send that just now.");
      setStatus("error");
    } catch {
      setMessage("We couldn’t reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  function focusFirstError(found: ContactErrors) {
    const first = (["name", "phone", "email"] as const).find((key) => found[key]);
    if (first) dialog.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  const firstName = form.name.trim().split(/\s+/)[0];

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClose={() => setOpen(false)}
      // A click on the dimmed backdrop lands on the dialog itself.
      onClick={(event) => event.target === dialog.current && close()}
      data-lenis-prevent
      className={cn(
        "m-auto w-[calc(100%-32px)] max-w-[640px] overflow-visible bg-transparent p-0 text-ivory",
        "backdrop:bg-ink/80 backdrop:backdrop-blur-sm open:animate-rise motion-reduce:open:animate-none",
      )}
    >
      <div className="card-edge relative max-h-[calc(100dvh-32px)] overflow-y-auto rounded-card border border-gold/15 bg-ink-2 p-6 sm:p-8">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 grid size-[44px] place-items-center rounded-pill border border-gold/25 text-[18px] transition-colors duration-hover hover:border-gold hover:text-gold-light"
        >
          <Plus className="rotate-45" />
        </button>

        {status === "sent" ? (
          <div className="py-8 pr-12" role="status">
            <span className="grid size-[48px] place-items-center rounded-pill bg-gold text-[22px] text-ink">
              <Check />
            </span>
            <h2 id={titleId} className="mt-6 font-display text-h3 font-semibold">
              Thanks{firstName ? `, ${firstName}` : ""}.
            </h2>
            <p className="mt-3 max-w-[44ch] text-body text-ivory/80">
              We’ve got your details and will get back to you soon on <span className="whitespace-nowrap">{form.phone}</span>.
            </p>
            <button type="button" onClick={close} className={cn(buttonClass("outline", "lg"), "mt-8")}>
              Close
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={submit}>
            <h2 id={titleId} className="pr-12 font-display text-h3 font-semibold">
              Tell us about <span className="serif-accent text-gold-gradient">your brand.</span>
            </h2>
            <p className="mt-3 text-[16px] text-ivory/70">Leave your details and we’ll get back to you.</p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <Field label="Your name" required error={errors.name}>
                {(props) => (
                  <input
                    {...props}
                    ref={firstField}
                    name="name"
                    autoComplete="name"
                    maxLength={80}
                    value={form.name}
                    onChange={(event) => update("name", event.target.value)}
                    className={cn(inputClass, "h-[52px]")}
                  />
                )}
              </Field>
              <Field label="Phone / WhatsApp" required error={errors.phone}>
                {(props) => (
                  <input
                    {...props}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={20}
                    placeholder="+91"
                    value={form.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    className={cn(inputClass, "h-[52px]")}
                  />
                )}
              </Field>
              <Field label="Email" error={errors.email}>
                {(props) => (
                  <input
                    {...props}
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={120}
                    value={form.email}
                    onChange={(event) => update("email", event.target.value)}
                    className={cn(inputClass, "h-[52px]")}
                  />
                )}
              </Field>
              <Field label="Brand or business">
                {(props) => (
                  <input
                    {...props}
                    name="business"
                    autoComplete="organization"
                    maxLength={100}
                    value={form.business}
                    onChange={(event) => update("business", event.target.value)}
                    className={cn(inputClass, "h-[52px]")}
                  />
                )}
              </Field>
            </div>

            <fieldset className="mt-6">
              <legend className="text-[15px] font-medium text-ivory">What do you need?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {services.map((service) => (
                  <label key={service} className={chipClass}>
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={form.services.includes(service)}
                      onChange={() => toggleService(service)}
                    />
                    {service}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="text-[15px] font-medium text-ivory">Package</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {packages.map((item) => (
                  <label key={item} className={chipClass}>
                    <input
                      type="radio"
                      name="package"
                      className="sr-only"
                      checked={form.package === item}
                      onChange={() => update("package", item)}
                    />
                    {item}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-6">
              <Field label="Anything else we should know?">
                {(props) => (
                  <textarea
                    {...props}
                    name="message"
                    rows={3}
                    maxLength={1500}
                    value={form.message}
                    onChange={(event) => update("message", event.target.value)}
                    className={cn(inputClass, "block resize-y py-3 leading-[1.5]")}
                  />
                )}
              </Field>
            </div>

            {/* Hidden from people; only bots fill it in. */}
            <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
              <label>
                Website
                <input name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
              </label>
            </div>

            {status === "error" && (
              <p role="alert" className="mt-6 rounded-sm border border-error/50 px-4 py-3 text-[15px] text-ivory/90">
                {message} You can also{" "}
                <a
                  href={fallbackHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-gold-light underline underline-offset-4"
                >
                  {fallbackLabel}
                </a>
                .
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className={cn(buttonClass("gold", "lg"), "mt-8 w-full disabled:cursor-wait disabled:opacity-70")}
            >
              {status === "sending" ? "Sending…" : "Send"} {status !== "sending" && <ArrowUpRight />}
            </button>
            <p className="mt-3 text-center text-[14px] text-muted">We only use your details to reply to you.</p>
          </form>
        )}
      </div>
    </dialog>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; required?: boolean }) => ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[15px] font-medium text-ivory">
        {label}
        {required && <span className="text-gold-light"> *</span>}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": error ? errorId : undefined, required })}
      {error && (
        <p id={errorId} className="mt-2 text-[14px] text-error">
          {error}
        </p>
      )}
    </div>
  );
}
