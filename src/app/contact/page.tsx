import type { Metadata } from "next";
import { ClipboardList, MapPin, MessageCircle, Phone, Mail } from "lucide-react";
import { InteriorPage, PageHero, SectionHeading } from "@/components/layout/InteriorPage";

export const metadata: Metadata = { title: "Contact POA Solar Concept", description: "Prepare your solar project brief and learn what information helps POA Solar Concept understand your energy needs." };

const details = ["Your property type and location", "The appliances or equipment you need to power", "Your current electricity and generator usage", "How long you need backup power to last", "Any existing solar, inverter or battery equipment"];

export default function ContactPage() {
  return (
    <InteriorPage>
      <PageHero eyebrow="CONTACT / START A CONVERSATION" title={<>Tell us what you<br /><span className="text-[#C86D44]">want to power.</span></>} description="A useful solar conversation starts with understanding your space, your energy needs and what you want to improve. Use this guide to prepare your project brief." />
      <section className="bg-[#EAE8E6] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7"><SectionHeading eyebrow="YOUR PROJECT BRIEF" title={<>A little context makes<br />the first conversation better.</>} description="Before requesting a quote or system recommendation, gather the details below. They help make an initial discussion more useful." /><div className="rounded-[24px] bg-[#F7F3EE] p-7 sm:p-9"><div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAE1D8] text-[#9E5634]"><ClipboardList className="h-5 w-5" /></span><h2 className="text-xl font-semibold">What to have ready</h2></div><ul className="mt-7 space-y-5">{details.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#514943]"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#C86D44]" />{item}</li>)}</ul></div></div>
          <aside className="lg:col-span-5"><div className="rounded-[24px] bg-[#120D0A] p-7 text-white sm:p-9"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D18A68]">CONTACT INFORMATION</p><h2 className="mt-4 text-2xl font-semibold">Official contact details</h2><p className="mt-4 text-sm leading-relaxed text-[#B8AFA8]">The public phone number, email address, WhatsApp link and business address have not yet been provided for this website. They should be added here before launch so visitors can reach the right team directly.</p><div className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm text-[#D2C8C0]"><p className="flex items-center gap-3"><Phone className="h-4 w-4 text-[#D18A68]" /> Phone / WhatsApp — to be added</p><p className="flex items-center gap-3"><Mail className="h-4 w-4 text-[#D18A68]" /> Email — to be added</p><p className="flex items-center gap-3"><MapPin className="h-4 w-4 text-[#D18A68]" /> Business address — to be added</p></div></div><div className="mt-5 rounded-[20px] border border-[#DCD3C9] bg-[#F7F3EE] p-6"><div className="flex items-center gap-2 text-[#9E5634]"><MessageCircle className="h-4 w-4" /><p className="text-xs font-semibold uppercase tracking-[0.16em]">Next step</p></div><p className="mt-3 text-sm leading-relaxed text-[#5C5652]">Once the official contact channels are confirmed, this page can be connected to a working enquiry form and direct messaging.</p></div></aside>
        </div>
      </section>
    </InteriorPage>
  );
}
