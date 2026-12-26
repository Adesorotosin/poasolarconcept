"use client";

import { useState, type ChangeEvent } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { site } from "@/data/site";

const propertyTypes = ["Home", "Office / business", "Shop or retail", "Industrial / workshop", "Other"];

const fieldClass =
  "w-full rounded-xl border border-[#DED5CB] bg-[#FCFBF9] px-4 py-3.5 text-sm text-[#14110F] placeholder:text-[#A39A92] focus:border-[#C86D44] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D44]/15 transition";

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

  const valid = form.name.trim().length > 1 && form.phone.trim().length >= 7 && form.details.trim().length > 4;

  const message = [
    "Hello POA Solar Concept, I'd like to discuss a solar solution.",
    "",
    `Name: ${form.name.trim()}`,
    form.phone.trim() && `My contact number: ${form.phone.trim()}`,
    `Property type: ${form.property}`,
    form.location.trim() && `Property location: ${form.location.trim()}`,
    form.spend.trim() && `Monthly electricity and generator spend: ${form.spend.trim()}`,
    "",
    `What I need to power: ${form.details.trim()}`,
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
    if (!valid) {
      setShowErrors(true);
      return;
    }
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
    : "";

  const nameInvalid = showErrors && form.name.trim().length <= 1;
  const phoneInvalid = showErrors && form.phone.trim().length < 7;\n  const detailsInvalid = showErrors && form.details.trim().length <= 4;

  return (
    <div id="project-enquiry" className="rounded-[24px] border border-[#E3DAD0] bg-[#F7F3EE] p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9E5634]">PROJECT ENQUIRY</p>
        <span className="rounded-full border border-[#D9C9BB] px-3 py-1 text-[10px] text-[#76685D]">No commitment</span>
      </div>
      <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#14110F] sm:text-[1.75rem]">Let’s understand what you need.</h2>
      <p className="mt-2 text-sm leading-relaxed text-[#6B625B]">Share a few details. We’ll prepare your message in WhatsApp so you can review it before sending.</p>

      <div className="mt-7 grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="mb-2 block text-xs font-semibold text-[#514943]">Your name <span className="text-[#B55E37]">*</span></label>
          <input id="enq-name" className={fieldClass} value={form.name} onChange={update("name")} autoComplete="name" aria-invalid={nameInvalid} aria-describedby={nameInvalid ? "enq-name-error" : undefined} placeholder="e.g. Oluwatosin Adesoro" />
          {nameInvalid && <p id="enq-name-error" className="mt-1.5 text-xs text-[#B3401F]">Please enter your name.</p>}
        </div>
        <div>
          <label htmlFor="enq-phone" className="mb-2 block text-xs font-semibold text-[#514943]">Your phone number <span className="text-[#B55E37]">*</span></label>
          <input id="enq-phone" type="tel" className={fieldClass} value={form.phone} onChange={update("phone")} autoComplete="tel" required aria-invalid={phoneInvalid} aria-describedby={phoneInvalid ? "enq-phone-error" : undefined} placeholder="+234…" />\n          {phoneInvalid && <p id="enq-phone-error" className="mt-1.5 text-xs text-[#B3401F]">Please enter a valid contact number.</p>}
        </div>
        <div>
          <label htmlFor="enq-property" className="mb-2 block text-xs font-semibold text-[#514943]">What type of property?</label>
          <select id="enq-property" className={fieldClass} value={form.property} onChange={update("property")}>
            {propertyTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="enq-location" className="mb-2 block text-xs font-semibold text-[#514943]">Where is it located?</label>
          <input id="enq-location" className={fieldClass} value={form.location} onChange={update("location")} placeholder="Area, city or state" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="enq-spend" className="mb-2 block text-xs font-semibold text-[#514943]">Typical monthly power spend <span className="font-normal text-[#8C847E]">(optional)</span></label>
          <input id="enq-spend" className={fieldClass} value={form.spend} onChange={update("spend")} placeholder="e.g. ₦120,000 on electricity and fuel" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="enq-details" className="mb-2 block text-xs font-semibold text-[#514943]">What would you like to power? <span className="text-[#B55E37]">*</span></label>
          <textarea id="enq-details" rows={5} className={`${fieldClass} resize-y`} value={form.details} onChange={update("details")} aria-invalid={detailsInvalid} aria-describedby={detailsInvalid ? "enq-details-error" : "enq-details-hint"} placeholder="For example: 3-bedroom home, air conditioners, fridge, lights and Wi-Fi. I’d like backup through the night." />
          <p id="enq-details-hint" className="mt-2 text-xs leading-relaxed text-[#8C847E]">List the main appliances or equipment, and how long you need power when the grid is unavailable.</p>
          {detailsInvalid && <p id="enq-details-error" className="mt-1.5 text-xs text-[#B3401F]">Please tell us a little about what you need to power.</p>}
        </div>
      </div>

      <div className="mt-7 space-y-3">
        {whatsappHref ? (
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={guard} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C86D44] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#AD5935] active:scale-[0.99]">
            <MessageCircle className="h-4 w-4" /> Continue to WhatsApp
          </a>
        ) : (
          <p className="rounded-xl bg-[#FCE9E2] p-3 text-sm text-[#8D3F27]">WhatsApp contact is currently unavailable. Please try again later.</p>
        )}
        <button type="button" onClick={copy} className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D9CFC4] px-6 py-3.5 text-sm font-medium text-[#514943] transition hover:border-[#C86D44] hover:text-[#9E5634]">
          {copied ? <Check className="h-4 w-4 text-[#9E5634]" /> : <Copy className="h-4 w-4" />}
          {copied ? "Brief copied" : "Copy enquiry instead"}
        </button>
      </div>
      <p role="status" className="mt-4 text-center text-[11px] leading-relaxed text-[#8C847E]">Your phone number is required. Your details are not submitted or stored on this website; WhatsApp opens with a prepared message for you to review and send.</p>
    </div>
  );
}
