import type { Metadata } from "next";
import { InteriorPage, PageHero } from "@/components/layout/InteriorPage";

export const metadata: Metadata = { title: "Terms of Service", description: "Read the POA Solar Concept website terms of service draft." };

export default function TermsOfServicePage() {
  return (
    <InteriorPage>
      <PageHero eyebrow="WEBSITE INFORMATION / TERMS" title={<>Clear expectations.<br /><span className="text-[#C86D44]">Better decisions.</span></>} description="These draft terms describe basic use of the POA Solar Concept website. They require business and legal review before publication." />
      <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="rounded-xl border border-[#D9C9BA] bg-[#EEE5DC] p-4 text-sm leading-relaxed text-[#68452F]">Draft notice: these terms are a website-content starting point, not a final service contract, quotation, warranty or installation agreement. The business's registered details and commercial terms must be confirmed.</p>
        <div className="mt-10 space-y-9 text-sm leading-7 text-[#514943]">
          <section><h2 className="text-xl font-semibold text-[#14110F]">1. Website use</h2><p className="mt-3">You may use this website to learn about POA Solar Concept and its solar-related services. You agree not to misuse the website, interfere with its operation or attempt unauthorised access to its systems.</p></section>
          <section><h2 className="text-xl font-semibold text-[#14110F]">2. Information on this website</h2><p className="mt-3">Website descriptions are general information only. System suitability, equipment selection, pricing, expected performance and savings depend on the property, energy use, site conditions and final technical assessment.</p></section>
          <section><h2 className="text-xl font-semibold text-[#14110F]">3. Estimates and quotations</h2><p className="mt-3">Any estimate or illustrative calculator result is not a binding offer. A formal quotation should state the equipment, scope, price, payment terms, exclusions, delivery schedule and validity period.</p></section>
          <section><h2 className="text-xl font-semibold text-[#14110F]">4. Installation and warranties</h2><p className="mt-3">Installation scope, commissioning, maintenance responsibilities and warranty coverage must be set out in the relevant written agreement. No specific warranty period or performance guarantee should be inferred from general website content.</p></section>
          <section><h2 className="text-xl font-semibold text-[#14110F]">5. Intellectual property</h2><p className="mt-3">Unless otherwise stated, website text, design elements and branding are owned by or used with permission by POA Solar Concept. You may not reproduce or commercially use them without permission.</p></section>
          <section><h2 className="text-xl font-semibold text-[#14110F]">6. Third-party services and links</h2><p className="mt-3">The website may link to third-party websites or services. POA Solar Concept does not control their content or practices and their own terms may apply.</p></section>
          <section><h2 className="text-xl font-semibold text-[#14110F]">7. Liability and applicable law</h2><p className="mt-3">The final terms must be reviewed to reflect applicable Nigerian law, the correct contracting entity and any legally required consumer protections. This draft does not attempt to exclude rights that cannot lawfully be excluded.</p></section>
          <section><h2 className="text-xl font-semibold text-[#14110F]">8. Contact and updates</h2><p className="mt-3">Add verified business contact details, an effective date and a process for updating these terms before launch.</p></section>
        </div>
      </article>
    </InteriorPage>
  );
}
