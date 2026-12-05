import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { InteriorPage, PageHero, PageCTA } from "@/components/layout/InteriorPage";
import { services } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? { title: service.title, description: service.shortDescription } : { title: "Service not found" };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <InteriorPage>
      <PageHero eyebrow={`SERVICE ${service.number} / POA SOLAR CONCEPT`} title={<>{service.title.split(" ").slice(0, -1).join(" ")} <span className="text-[#C86D44]">{service.title.split(" ").slice(-1)}</span></>} description={service.shortDescription} />
      <section className="bg-[#F7F3EE] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Link href="/services" className="mb-10 inline-flex items-center gap-2 text-xs font-medium text-[#9E5634] hover:text-[#6F3C25]"><ArrowLeft className="h-4 w-4" /> All services</Link>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9E5634]">A THOUGHTFUL START</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">Designed around what matters to you.</h2>
            <p className="mt-6 text-base leading-relaxed text-[#5C5652]">{service.description}</p>
            <div className="mt-10 rounded-[22px] bg-[#EAE8E6] p-7 sm:p-9"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9E5634]">WHO IT'S FOR</p><p className="mt-3 text-base leading-relaxed text-[#38312D]">{service.bestFor}</p></div>
          </div>
          <aside className="lg:col-span-5"><div className="rounded-[24px] bg-[#120D0A] p-7 text-white sm:p-9"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D18A68]">WHAT WE CONSIDER</p><h3 className="mt-4 text-2xl font-semibold">A solution with a clear purpose.</h3><ul className="mt-7 space-y-5">{service.benefits.map((benefit) => <li key={benefit} className="flex items-start gap-3 text-sm leading-relaxed text-[#D2C8C0]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D47D54]" />{benefit}</li>)}</ul><Link href="/contact" className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#C86D44] px-5 py-3 text-sm font-medium text-white hover:bg-[#B55E37]">Discuss this service <ArrowUpRight className="h-4 w-4" /></Link></div></aside>
        </div>
      </section>
      <PageCTA title="Let's talk about your energy needs." description="A useful first conversation starts with the property, the equipment you need to run and the power challenges you want to solve." />
    </InteriorPage>
  );
}
