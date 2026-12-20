// Public contact details for POA Solar Concept.
// The WhatsApp number is the confirmed primary contact channel.
export const site = {
  name: "POA Solar Concept",
  // Digits only, with country code.
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "2348029579538").replace(/\\D/g, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "",
  address: process.env.NEXT_PUBLIC_ADDRESS ?? "",
};
