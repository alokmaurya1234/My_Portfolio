"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { profile } from "@/content/profile";

/**
 * Contact form that hands the message to WhatsApp: clicking Send opens a chat with me
 * (app on phones, WhatsApp Web on computers) with the visitor's name and message typed in.
 * Without a WhatsApp number in profile.ts it opens the visitor's email app instead.
 * Nothing is stored or sent by this site itself, so no API keys are needed.
 */
const HAS_WHATSAPP = profile.whatsapp.replace(/\D/g, "").length > 0;

function buildMessage(name: string, message: string) {
  return `Hi Alok, I'm ${name}.\n\n${message}\n\n(sent from your portfolio)`;
}

function deliveryUrl(name: string, message: string) {
  const text = buildMessage(name, message);
  if (HAS_WHATSAPP) {
    return `https://wa.me/${profile.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
  }
  const subject = `Portfolio message from ${name}`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
}

const fieldClass =
  "mt-2 w-full border-b border-line-light bg-transparent pb-3 text-lg text-paper placeholder:text-paper/35 focus:border-brand-soft focus:outline-none";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const url = deliveryUrl(String(data.get("name") ?? "").trim(), String(data.get("message") ?? "").trim());

    if (HAS_WHATSAPP) window.open(url, "_blank", "noopener,noreferrer");
    else window.location.href = url;

    setSent(true);
    form.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <label htmlFor="contact-name" className="label-mono text-paper/55">Name</label>
        <input id="contact-name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="contact-message" className="label-mono text-paper/55">Message</label>
        <textarea id="contact-message" name="message" required rows={4} placeholder="Tell me about your project" className={`${fieldClass} resize-none`} />
      </div>

      <div aria-live="polite">
        {sent && (
          <p className="mb-4 text-sm text-paper/80">
            {HAS_WHATSAPP
              ? "WhatsApp opened with your message. Just tap send there."
              : "Your email app opened with the message. Just hit send there."}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="rounded-full bg-paper px-8 py-3.5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-brand hover:text-paper"
      >
        {HAS_WHATSAPP ? "Send on WhatsApp" : "Send message"}
      </button>
    </form>
  );
}
