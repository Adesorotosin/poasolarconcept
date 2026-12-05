import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InteriorPage, PageHero } from "@/components/layout/InteriorPage";

export default function NotFound() {
  return (
    <InteriorPage>
      <PageHero
        eyebrow="404 / PAGE NOT FOUND"
        title={<>This page has<br /><span className="text-[#C86D44]">lost power.</span></>}
        description="The page you're looking for doesn't exist or has moved. Head back home or explore what we do."
      />
      <section className="bg-[#F7F3EE] px-4 py-16 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-4">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-[#120D0A] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#C86D44]">Back to home <ArrowUpRight className="h-4 w-4" /></Link>
          <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-[#D9CFC4] px-6 py-3.5 text-sm font-medium text-[#14110F] transition hover:border-[#C86D44]">Our services</Link>
        </div>
      </section>
    </InteriorPage>
  );
}
