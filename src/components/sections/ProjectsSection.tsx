import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ProjectItem {
  id: string;
  category: string;
  title: string;
  image: string;
  alt: string;
  href: string;
}

const featuredProject: ProjectItem = {
  id: "residential",
  category: "RESIDENTIAL SOLAR",
  title: "A brighter kind of home.",
  image: "/images/project-residential.jpg",
  alt: "Modern residential home in Nigeria equipped with rooftop solar panels at dusk",
  href: "/projects#residential",
};

const sideProjects: ProjectItem[] = [
  {
    id: "commercial",
    category: "COMMERCIAL SOLAR",
    title: "Built for business continuity.",
    image: "/images/project-commercial.jpg",
    alt: "Commercial warehouse and industrial facility with large rooftop solar array",
    href: "/projects#commercial",
  },
  {
    id: "battery",
    category: "BATTERY & BACKUP",
    title: "Ready when you need it.",
    image: "/images/project-battery.jpg",
    alt: "Wall-mounted solar battery storage and inverter system",
    href: "/projects#battery",
  },
];

function ProjectCard({
  project,
  className = "",
  sizes,
}: {
  project: ProjectItem;
  className?: string;
  sizes: string;
}) {
  return (
    <Link
      href={project.href}
      className={`group relative block overflow-hidden rounded-[24px] bg-[#241C17] shadow-none ${className}`}
    >
      <Image
        src={project.image}
        alt={project.alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />

      {/* Subtle vignette for floating pill legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
      />

      {/* Bottom Floating Caption Pill */}
      <div className="relative z-10 flex h-full items-end p-4 sm:p-5">
        <div className="flex w-full items-center justify-between gap-4 rounded-[18px] bg-[#F7F4EF] px-5 py-4 sm:px-6 sm:py-4.5 shadow-[0_6px_18px_rgba(0,0,0,0.09)] transition-transform duration-300 group-hover:-translate-y-0.5">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9E5634]">
              {project.category}
            </p>
            <h3 className="mt-1 text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#14110F]">
              {project.title}
            </h3>
          </div>

          <span className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-[#14110F] text-white transition-colors duration-200 group-hover:bg-[#C86D44]">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="bg-[#EAE8E6] text-[#14110F] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-12 mb-12 sm:mb-14">
          <div className="max-w-xl">
            <p className="mb-5 inline-flex w-fit max-w-full rounded-full border border-[#C86D44] px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A4E32] sm:px-5 sm:py-2.5 sm:text-[10px] sm:tracking-[0.2em]">
              NOW, PICTURE WHAT'S POSSIBLE
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-[-0.03em] leading-[1.06] text-[#14110F]">
              Good energy.
              <br />
              Great possibilities.
            </h2>
          </div>

          <div className="max-w-sm lg:pb-1">
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#5C5652]">
              From everyday comfort to business continuity.
              <br />
              See what a brighter energy future looks like.
            </p>
            <Link
              href="/projects"
              className="mt-3 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#9E5634] hover:text-[#7F4225] transition-colors group"
            >
              <span>Explore Our Projects</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Asymmetric Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Left Tall Feature Card */}
          <ProjectCard
            project={featuredProject}
            className="lg:col-span-7 min-h-[420px] sm:min-h-[520px] lg:min-h-[560px]"
            sizes="(max-width: 1024px) 100vw, 58vw"
          />

          {/* Right Stacked Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
            {sideProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                className="min-h-[255px] sm:min-h-[268px] flex-1"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            ))}
          </div>
        </div>

        {/* Bottom Micro-Bar */}
        <div className="mt-8 pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#8C847E]">
          <span className="normal-case tracking-normal text-xs text-[#8C847E]">
            Representative installation imagery. Replace with completed POA
            projects.
          </span>
          <span className="font-medium tracking-[0.2em] text-[#7D756F]">
            DESIGNED FOR LIFE. BUILT TO LAST.
          </span>
        </div>
      </div>
    </section>
  );
}