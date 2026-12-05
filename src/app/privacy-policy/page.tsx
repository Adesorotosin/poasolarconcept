import type { Metadata } from "next";
import { InteriorPage, PageHero } from "@/components/layout/InteriorPage";

export const metadata: Metadata = { title: "Privacy Policy", description: "Read the POA Solar Concept website privacy policy draft." };

export default function PrivacyPolicyPage() {
  return (
    <InteriorPage>
      <PageHero eyebrow="WEBSITE INFORMATION / PRIVACY" title={<>Your information<br /><span className="text-[#C86D44]">deserves care.</span></>} description="This page is a working privacy-policy draft for the POA Solar Concept website. It must be reviewed against the business's actual data practices before publication." />
      <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="rounded-xl border border-[#D9C9BA] bg-[#EEE5DC] p-4 text-sm leading-relaxed text-[#68452F]">Draft notice: the website's final contact channels, enquiry form, analytics tools, cookies and data-retention practices have not yet been confirmed. Do not treat this draft as a final legal policy.</p>
        <div className="prose-poa mt-10 space-y-9 text-sm leading-7 text-[#514943]">
          <section><h2 className="text-xl font-semibold text-[#14110F]">1. About this policy</h2><p className="mt-3">This policy explains how POA Solar Concept intends to handle personal information collected through its website and related enquiries. The final version should identify the correct legal business name and contact details.</p></section>
          <section><h2 className="text-xl font-semibold text-[#14110F]">2. Information that may be provided</h2><p className="mt-3">If you contact the business or submit a project enquiry, information may include your name, contact details, property or project information, and details about your energy requirements. Only information necessary to respond to the enquiry should be requested.</p></section>
          <section><h2 className="text-xl font-semibold text-[#14110F]">3. How information may be used</h2><p className="mt-3">Information may be used to respond to enquiries, understand a proposed project, prepare estimates, provide requested services and maintain business records. Any additional uses should be clearly explained and supported by an appropriate legal basis.</p></section>
          <section><h2 className="text-xl font-semibold text-[#14110F]">4. Sharing and service providers</h2><p className="mt-3">Personal information should not be sold. It may need to be shared with service providers who support website hosting, communications or business operations, subject to appropriate safeguards and only where necessary.</p></section>
          <section><h2 className="text-xl font-semibold text-[#14110F]">5. Security and retention</h2><p className="mt-3">Reasonable technical and organisational measures should be used to protect personal information. Information should be retained only for as long as needed for the purpose for which it was collected or as required by applicable law.</p></section>
          <section><h2 className="text-xl font-semibold text-[#14110F]">6. Your choices and rights</h2><p className="mt-3">Depending on applicable law, you may have rights to request access to, correction or deletion of personal information, or to object to certain processing. The final policy must provide a working contact channel for privacy requests.</p></section>
          <section><h2 className="text-xl font-semibold text-[#14110F]">7. Cookies and analytics</h2><p className="mt-3">The website's use of cookies, analytics and other tracking technologies must be confirmed before launch. This section should be updated to name the tools actually used and explain available controls.</p></section>
          <section><h2 className="text-xl font-semibold text-[#14110F]">8. Contact and updates</h2><p className="mt-3">Add the business's verified privacy contact email and address here. The policy should also show its effective date and be updated when actual data practices change.</p></section>
        </div>
      </article>
    </InteriorPage>
  );
}
