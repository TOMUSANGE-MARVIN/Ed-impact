"use server";

import { getPayloadClient } from "@/lib/payload";

const CURRENCIES = ["UGX", "USD", "GBP", "EUR"];
const FREQUENCIES = ["one-off", "monthly"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (value, max = 200) => String(value ?? "").trim().slice(0, max);

export async function submitDonation(_prevState, formData) {
  // Honeypot: real visitors never see or fill this field.
  if (clean(formData.get("website"))) {
    return { ok: true };
  }

  const data = {
    firstName: clean(formData.get("firstName"), 80),
    lastName: clean(formData.get("lastName"), 80),
    email: clean(formData.get("email"), 160).toLowerCase(),
    phone: clean(formData.get("phone"), 40),
    organisation: clean(formData.get("organisation"), 160),
    amount: Number(String(formData.get("amount") ?? "").replace(/[^\d.]/g, "")),
    currency: clean(formData.get("currency"), 3),
    frequency: clean(formData.get("frequency"), 10),
    message: clean(formData.get("message"), 2000),
  };

  if (!data.firstName || !data.lastName) return { ok: false, error: "Please enter your first and last name." };
  if (!EMAIL_RE.test(data.email)) return { ok: false, error: "Please enter a valid email address." };
  if (!Number.isFinite(data.amount) || data.amount <= 0) return { ok: false, error: "Please choose or enter a donation amount." };
  if (!CURRENCIES.includes(data.currency)) data.currency = "UGX";
  if (!FREQUENCIES.includes(data.frequency)) data.frequency = "one-off";

  try {
    const payload = await getPayloadClient();
    await payload.create({ collection: "donations", data, overrideAccess: true });
    return { ok: true };
  } catch (err) {
    console.error("Donation submission failed:", err);
    return { ok: false, error: "Something went wrong sending your pledge. Please try again or email us directly." };
  }
}
