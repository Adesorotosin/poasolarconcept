"use client";

import { useState, type ChangeEvent } from "react";
import { Check, Copy, Mail, MessageCircle } from "lucide-react";
import { site } from "@/data/site";

const propertyTypes = ["Home", "Office / business", "Shop or retail", "Industrial / workshop", "Other"];

const fieldClass =
  "w-full rounded-2xl border border-[#E2D9CF] bg-white px-4 py-3 text-sm text-[#14110F] placeholder:text-[#A39A92] focus:border-[#C86D44] focus:outline-none focus:ring-4 focus:ring-[#C86D44]/15 transition";

type FormState = {
  name: string;
  phone: string;
  property: string;
  location: string;
  spend: string;
  details: string;
};

export default function EnquiryForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    property: propertyTypes[0],
    location: "",
    spend: "",
    details: "",
  });
  const [showErrors, setShowErrors] = useState(false);
  const [copied, setCopied] = useState(false);

  const update =
    (key: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const valid = form.name.trim().length > 1 && form.details.trim().length > 4;

  const message = [
    "Hello POA Solar Concept, I'd like a solar quote.",
    "",
    `Name: ${form.name.trim()}`,
    form.phone.trim() && `Phone: ${form.phone.trim()}`,
    `Property: ${form.property}`,
    form.location.trim() && `Location: ${form.location.trim()}`,
    form.spend.trim() && `Monthly power spend: ${form.spend.trim()}`,
    "",
    `What I want to power: ${form.details.trim()}`,
  ]
    .filter((line): line is string => typeof line === "string")
    .join("\n");

  const guard = (e: { preventDefault: () => void }) => {
    if (!valid) {
      e.preventDefault();
      setShowErrors(true);
    }
  };

  const copy = async () => {
    if (!valid) return setShowErrors(true);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard unavailable; user can still select the text manually */
    }
  };

  const whatsappHref = site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}` : "";
  const mailHref = site.email
    ? `mailto:${site.email}?subject=${encodeURIComponent("Solar quote request")}&body=${encodeURIComponent(message)}`
    : "";

  const nameInvalid = showErrors && form.name.trim().length <= 1;
  const detailsInvalid = showErrors && form.details.trim().length <= 4;

  return (
    <div className="rounded-[24px] border border-[#E6DFD7] bg-white p-7 shadow-[0_24px_60px_rgba(20,17,15,0.06)] sm:p-9">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9E5634]">QUOTE REQUEST</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[#14110F]">Tell us about your project</h2>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="mb-1.5 block text-xs font-medium text-[#6B645E]">Your name *</label>
          <input id="enq-name" className={fieldClass} value={form.name} onChange={update("name")} autoComplete="name" aria-invalid={nameInvalid} placeholder="Full name" />
          {nameInvalid && <p className="mt-1.5 text-xs text-[#B3401F]">Please enter your name.</p>}
        </div>
        <div>
          <label htmlFor="enq-phone" className="mb-1.5 block text-xs font-medium text-[#6B645E]">Phone (optional)</label>
          <input id="enq-phone" type="tel" className={fieldClass} value={form.phone} onChange={update("phone")} autoComplete="tel" placeholder="+234" />
        </div>
        <div>
          <label htmlFor="enq-property" className="mb-1.5 block text-xs font-medium text-[#6B645E]">Property type</label>
          <select id="enq-property" className={fieldClass} value={form.property} onChange={update("property")}>
            {propertyTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="enq-location" className="mb-1.5 block text-xs font-medium text-[#6B645E]">Location</label>
          <input id="enq-location" className={fieldClass} value={form.location} onChange={update("location")} placeholder="City / area" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="enq-spend" className="mb-1.5 block text-xs font-medium text-[#6B645E]">Monthly electricity &amp; generator spend (optional)</label>
          <input id="enq-spend" className={fieldClass} value={form.spend} onChange={update("spend")} placeholder="e.g. ₦120,000" inputMode="text" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="enq-details" className="mb-1.5 block text-xs font-medium text-[#6B645E]">What do you want to power? *</label>
          <textarea id="enq-details" rows={4} className={`${fieldClass} resize-none`} value={form.details} onChange={update("details")} aria-invalid={detailsInvalid} placeholder="Appliances, backup hours, existing inverter or batteries…" />
          {detailsInvalid && <p className="mt-1.5 text-xs text-[#B3401F]">Tell us a little about what you need to power.</p>}
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {whatsappHref && (
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={guard} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B55E37] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#9E4F2C] active:scale-[0.98]">
            <MessageCircle className="h-4 w-4" /> Send on WhatsApp
          </a>
        )}
        {mailHref && (
          <a href={mailHref} onClick={guard} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#14110F] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#C86D44] active:scale-[0.98]">
            <Mail className="h-4 w-4" /> Send by email
          </a>
        )}
        <button type="button" onClick={copy} className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D9CFC4] px-6 py-3.5 text-sm font-medium text-[#14110F] transition hover:border-[#C86D44] active:scale-[0.98]">
          {copied ? <Check className="h-4 w-4 text-[#9E5634]" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied" : "Copy my brief"}
        </button>
      </div>
      <p role="status" className="mt-4 text-xs leading-relaxed text-[#8C847E]">
        {whatsappHref || mailHref
          ? "Your brief opens in WhatsApp or your email app, ready to send. Nothing is stored on this site."
          : "Direct channels are being confirmed. For now, copy your brief and send it to the POA team."}
      </p>
    </div>
  );
}
