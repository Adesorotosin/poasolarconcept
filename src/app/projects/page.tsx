import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InteriorPage, PageHero, PageCTA, SectionHeading } from "@/components/layout/InteriorPage";

export const metadata: Metadata = { title: "Projects & Applications", description: "Explore the kinds of residential, commercial and battery storage solar applications POA Solar Concept works with." };

const projects = [
  { id: "residential", title: "A brighter kind of home.", category: "RESIDENTIAL SOLAR", image: "/images/project-residential.jpg", alt: "Residential property with rooftop solar panels", text: "Solar planning for homes, with attention to everyday household loads and backup needs." },
  { id: "commercial", title: "Built for business continuity.", category: "COMMERCIAL SOLAR", image: "/images/project-commercial.jpg", alt: "Commercial facility with rooftop solar panels", text: "Energy solutions planned around business operations, working hours and critical equipment." },
  { id: "battery", title: "Ready when you need it.", category: "BATTERY & BACKUP", image: "/images/project-battery.jpg", alt: "Solar inverter and battery storage equipment", text: "Storage and inverter options considered as part of a complete energy system." },
];

export default function ProjectsPage() {
  return (
    <InteriorPage>
      <PageHero eyebrow="PROJECTS / SOLAR IN REAL LIFE" title={<>Different spaces.<br /><span className="text-[#C86D44]">A more considered kind of power.</span></>} description="Explore the types of properties and energy needs that solar can serve. The images on this page are representative examples, not verified POA customer installations." />
      <section className="bg-[#EAE8E6] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="APPLICATIONS" title={<>Good energy takes<br />different forms.</>} description="A useful solar system is shaped by its setting. Explore these example applications as a starting point for your own project conversation." />
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => <article id={project.id} key={project.id} className={`overflow-hidden rounded-[24px] bg-[#F7F3EE] ${index === 0 ? "lg:row-span-2" : ""}`}>
              <div className={`relative ${index === 0 ? "aspect-[5/4] lg:aspect-[4/3]" : "aspect-[16/9]"}`}><Image src={project.image} alt={project.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div>
              <div className="p-6 sm:p-8"><p className="text-[10px] font-semibold tracking-[0.2em] text-[#9E5634]">{project.category}</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">{project.title}</h2><p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5C5652]">{project.text}</p><Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#9E5634] hover:text-[#6F3C25]">Discuss a similar project <ArrowUpRight className="h-4 w-4" /></Link></div>
            </article>)}
          </div>
          <p className="mt-8 text-xs leading-relaxed text-[#817870]">Portfolio note: these visuals illustrate project categories only. Verified project photography, locations, system specifications and customer permissions should be added before presenting any work as a completed POA installation.</p>
        </div>
      </section>
      <PageCTA title="Have a property in mind?" description="Tell us about the space and the loads you want to support. We can help you plan the right questions for a solar assessment." />
    </InteriorPage>
  );
}
