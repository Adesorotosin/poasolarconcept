// Public contact details. Set these as environment variables (see .env.example)
// so the contact page shows real channels. Leave empty until confirmed.
export const site = {
  name: "POA Solar Concept",
  // Digits only, with country code, e.g. 2348012345678
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "",
  address: process.env.NEXT_PUBLIC_ADDRESS ?? "",
};
