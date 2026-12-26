"use client";

import { useState } from "react";
import { submitContactForm } from "@/app/actions";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(formData: FormData) {
    setStatus("sending");
    const result = await submitContactForm(formData);
    if (result.ok) {
      setStatus("success");
      setError("");
      const form = document.querySelector<HTMLFormElement>("#contact-form");
      form?.reset();
    } else {
      setStatus("error");
      setError(result.error || "Please try again.");
    }
  }

  return (
    <form id="contact-form" action={handleSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="field-label">Name *<input className="field" name="name" required placeholder="Your name" /></label>
        <label className="field-label">Phone<input className="field" name="phone" type="tel" placeholder="Your phone number" /></label>
      </div>
      <label className="field-label">Email *<input className="field" name="email" type="email" required placeholder="you@example.com" /></label>
      <label className="field-label">Product interest
        <select className="field" name="interest" defaultValue="">
          <option value="" disabled>Select a product</option>
          <option>Switchable Smart Film</option>
          <option>Transparent LED Display</option>
          <option>UTD Projection Film</option>
          <option>Digital Billboards</option>
          <option>General enquiry</option>
        </select>
      </label>
      <label className="field-label">Message *<textarea className="field min-h-32 resize-y" name="message" required placeholder="Tell us about your project" /></label>
      <button className="button-primary w-full sm:w-auto" disabled={status === "sending"} type="submit">
        {status === "sending" ? "Sending…" : "Send Enquiry"}
      </button>
      {status === "success" && <p className="text-sm font-semibold text-emerald-700" role="status">Thank you. Your enquiry has been sent.</p>}
      {status === "error" && <p className="text-sm font-semibold text-red-600" role="alert">{error}</p>}
    </form>
  );
}
