import { site } from "@/content/site";

/** Shared by the contact form and the /api/contact route. */

export const SERVICE_OPTIONS = [...site.services.map((service) => service.title), "Not sure yet"];
export const PACKAGE_OPTIONS = [...site.pricing.packages.map((item) => item.name), "Not sure yet"];

export const LIMITS = { name: 80, phone: 20, email: 120, business: 100, message: 1500 } as const;

export interface ContactPayload {
  name: string;
  phone: string;
  email: string;
  business: string;
  services: string[];
  package: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

export const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export function validate(body: Record<string, unknown>): { data: ContactPayload; errors: ContactErrors } {
  const services = Array.isArray(body.services) ? body.services : [];
  const data: ContactPayload = {
    name: text(body.name, LIMITS.name),
    phone: text(body.phone, LIMITS.phone),
    email: text(body.email, LIMITS.email),
    business: text(body.business, LIMITS.business),
    services: SERVICE_OPTIONS.filter((option) => services.includes(option)),
    package: PACKAGE_OPTIONS.includes(String(body.package)) ? String(body.package) : "",
    message: text(body.message, LIMITS.message),
  };

  const errors: ContactErrors = {};
  if (data.name.length < 2) errors.name = "Please tell us your name.";
  const digits = data.phone.replace(/\D/g, "");
  if (!/^[+\d][\d\s()-]*$/.test(data.phone) || digits.length < 7 || digits.length > 15) {
    errors.phone = "Please enter a phone number we can call or WhatsApp.";
  }
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "That email doesn’t look right.";
  return { data, errors };
}
