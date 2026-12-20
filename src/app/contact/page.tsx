import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, ClipboardList, MessageCircle } from "lucide-react";
import { InteriorPage, PageHero, SectionHeading } from "@/components/layout/InteriorPage";
import EnquiryForm from "@/components/sections/EnquiryForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact POA Solar Concept",
  description: "Tell POA Solar Concept what you need to power and start a conversation about a solar solution for your home or business.",
};

const details = [
  "Your property type and location",
  "The appliances or equipment you need to power",
  "Your current electricity and generator usage",
  "How long you need backup power to last",
  "Any existing solar, inverter or battery equipment",
];

const nextSteps = [
  { number: "01", title: "Tell us about your space", copy: "Share the property details and the equipment you want to keep running." },
  { number: "02", title: "Review your message", copy: "Your enquiry opens in WhatsApp, where you can check the details before sending." },
  { number: "03", title: "Start the conversation", copy: "The POA team can use your brief to understand the project and discuss the next steps." },
];

export default function ContactPage() {
  const whatsappUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}` : "";

  return (
    <InteriorPage>
      <PageHero
        eyebrow="CONTACT / LET'S TALK ABOUT YOUR POWER"
        title={<>A better power plan<br /><span className="text-[#C86D44]">starts with a conversation.</span></>}
        description="Whether you’re planning for a home, a business or a new project, tell us what matters most. We’ll use the details to make your first conversation more useful."
      />

      <section className="bg-[#EAE8E6] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="START WITH THE ESSENTIALS"
              title={<>Help us understand<br />what you need to power.</>}
              description="A few practical details can help shape a more useful first discussion. You don’t need to know your system size or technical specifications yet."
            />

            <div className="rounded-[24px] border border-[#E3DAD0] bg-[#F7F3EE] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAE1D8] text-[#9E5634]">
                  <ClipboardList className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E5634]">BEFORE YOU BEGIN</p>
                  <h2 className="mt-1 text-lg font-semibold text-[#14110F]">What to have in mind</h2>
                </div>
              </div>
              <ul className="mt-6 space-y-4">
                {details.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#514943]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E9DED4] text-[#9E5634]">
                      <Check className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-[24px] bg-[#120D0A] p-6 text-white sm:p-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D18A68]">PREFER A DIRECT MESSAGE?</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em]">Talk to POA on WhatsApp.</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C9BEB6]">You can message us directly, or use the enquiry form to prepare a more detailed project brief.</p>
              {whatsappUrl && (
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#C86D44] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#C86D44]">
                  <MessageCircle className="h-4 w-4" /> WhatsApp POA <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <p className="mt-4 text-xs tracking-[0.08em] text-[#D18A68]">+234 802 957 9538</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="bg-[#F7F3EE] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="A SIMPLE WAY TO BEGIN"
            title={<>From your first message<br />to a clearer next step.</>}
            description="We want the first interaction to feel straightforward. Here’s how the enquiry process begins."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {nextSteps.map((step) => (
              <div key={step.number} className="border-t border-[#D9CFC4] pt-5">
                <p className="font-serif text-2xl italic text-[#C86D44]">{step.number}</p>
                <h3 className="mt-4 text-lg font-semibold text-[#17120F]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B625B]">{step.copy}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-4 border-t border-[#DED5CB] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-[#6B625B]">Not sure what system you need yet? That’s fine. Start with the appliances and equipment you want to keep running.</p>
            <Link href="#project-enquiry" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#9E5634] transition hover:text-[#6F3C25]">
              Start your enquiry <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </InteriorPage>
  );
}
