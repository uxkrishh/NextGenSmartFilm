"use server";

import { Resend } from "resend";

export async function submitContactForm(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const interest = String(formData.get("interest") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name || !email || !message) return { ok: false, error: "Please complete the required fields." };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === "re_your_api_key") {
    return { ok: false, error: "Email service setup is incomplete. Please configure RESEND_API_KEY and restart the server." };
  }

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: process.env.FROM_EMAIL || "NextGen Website <onboarding@resend.dev>",
      to: [process.env.TO_EMAIL || "nextgensmartfilm@gmail.com"],
      replyTo: email,
      subject: `Website enquiry: ${interest || "General"} — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nInterest: ${interest}\n\nMessage:\n${message}`,
    });
    return { ok: true, error: null };
  } catch {
    return { ok: false, error: "Your message could not be sent. Please try WhatsApp." };
  }
}
