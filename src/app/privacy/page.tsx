import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy", description: "Privacy policy for the NextGen Smart Film & LED website." };

export default function PrivacyPage() {
  return (
    <main className="container-shell py-20">
      <article className="mx-auto max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="text-5xl font-black tracking-[-0.04em]">Privacy Policy</h1>
        <div className="mt-8 space-y-5 leading-8 text-slate-600">
          <p>NextGen Smart Film & LED respects your privacy and handles enquiry information only for communication, quotation and project support purposes.</p>
          <p>Information submitted through the contact form may include your name, email address, phone number, product interest and message. This information is used to respond to your request and improve customer support.</p>
          <p>We do not sell personal information. Third-party services used for email delivery or website analytics may process information under their own privacy policies.</p>
          <p>For privacy questions or data requests, contact <a className="font-bold text-blue-600" href="mailto:nextgensmartfilm@gmail.com">nextgensmartfilm@gmail.com</a>.</p>
        </div>
      </article>
    </main>
  );
}
