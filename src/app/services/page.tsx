import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Home, Building2, Sun, BatteryCharging, Wrench, MessageSquareText } from "lucide-react";
import { InteriorPage, PageHero, PageCTA, SectionHeading } from "@/components/layout/InteriorPage";
import { services } from "@/data/services";

export const metadata: Metadata = { title: "Solar Services", description: "Explore residential and commercial solar installation, equipment, storage, maintenance and energy consulting services." };

const icons = [Home, Building2, Sun, BatteryCharging, Wrench, MessageSquareText];

export default function ServicesPage() {
  return (
    <InteriorPage>
      <PageHero eyebrow="SOLAR SOLUTIONS / WHAT WE DO" title={<>Energy solutions for<br /><span className="text-[#C86D44]">the way you live and work.</span></>} description="From planning and equipment selection to installation and ongoing care, explore the services that can help make your power more dependable." />
      <section className="bg-[#EAE8E6] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="OUR SERVICES" title={<>One energy partner.<br />Different ways to get there.</>} description="Every property has different needs. Start with the service that best matches your project, then talk with us about the right next step." />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = icons[index];
              return <Link key={service.slug} href={`/services/${service.slug}`} className="group flex min-h-[285px] flex-col justify-between rounded-[22px] bg-[#F7F3EE] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(20,17,15,0.08)] sm:p-8">
                <div><div className="mb-8 flex items-center justify-between"><Icon className="h-6 w-6 text-[#9E5634]" strokeWidth={1.7} /><span className="text-xs tracking-widest text-[#8C847E]">{service.number}</span></div><h2 className="text-xl font-semibold tracking-tight text-[#14110F]">{service.title}</h2><p className="mt-3 text-sm leading-relaxed text-[#5F5954]">{service.shortDescription}</p></div>
                <div className="mt-8 flex items-center justify-between text-sm font-medium text-[#9E5634]"><span>Explore service</span><ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></div>
              </Link>;
            })}
          </div>
        </div>
      </section>
      <PageCTA title="Not sure which service fits your needs?" description="Share what you want to power, what you currently use and what you want to improve. We can help you identify a sensible starting point." />
    </InteriorPage>
  );
}
