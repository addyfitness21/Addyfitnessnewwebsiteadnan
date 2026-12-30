/**
 * Business details used across the site. Prices live in catalog.ts, next to
 * the program, diet plan or doctor they belong to.
 */
export const site = {
  name: "AddyFitness",
  whatsapp: "919861787335",
  phoneLabel: "+91 98617 87335",
  phoneHref: "tel:+919861787335",
  email: "help@addyfitness.com",
  hours: "Mon–Fri, 8am–5pm IST",
  linkedin: "https://www.linkedin.com/company/addy-fitness/",
  address: null as string | null,
};

/** Rupees, GST included. `null` means not published yet. */
export type Price = number | null;

export const consultMinutes: number | null = null;

export function money(value: Price, fallback = "On consult") {
  return value === null ? fallback : "₹" + value.toLocaleString("en-IN");
}

/** Adds prices together; the total is unknown if any part is unknown. */
export function sum(...parts: Price[]): Price {
  return parts.reduce<Price>((a, b) => (a === null || b === null ? null : a + b), 0);
}

export function waLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Opens WhatsApp with the message ready. The visitor presses send themselves. */
export function openWhatsApp(message: string) {
  window.open(waLink(message), "_blank", "noopener,noreferrer");
}

/** True for a 10-digit Indian mobile number, with or without +91 or a leading 0. */
export function isMobile(value: string) {
  return /^(?:\+?91|0)?[6-9]\d{9}$/.test(value.replace(/[\s-]/g, ""));
}
