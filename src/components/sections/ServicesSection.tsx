import Link from "next/link";
import {
  Home,
  Building2,
  Sun,
  BatteryCharging,
  Wrench,
  MessageSquareText,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
}

const services: ServiceItem[] = [
  {
    number: "01",
    title: "Residential solar",
    description:
      "A home that stays on. Custom solar systems for everyday comfort and energy independence.",
    icon: Home,
    href: "/services/residential-solar",
  },
  {
    number: "02",
    title: "Commercial installations",
    description:
      "Power that works as hard as you do. Right-sized systems for offices, shops and businesses.",
    icon: Building2,
    href: "/services/commercial-solar",
  },
  {
    number: "03",
    title: "Panels & equipment",
    description:
      "Quality components. Lasting performance. Solar panels and equipment selected for your project.",
    icon: Sun,
    href: "/services/solar-panels-equipment",
  },
  {
    number: "04",
    title: "Inverters & batteries",
    description:
      "Store the sun. Stay powered. Intelligent inverters and batteries that keep essentials running.",
    icon: BatteryCharging,
    href: "/services/inverters-batteries",
  },
  {
    number: "05",
    title: "Maintenance & support",
    description:
      "Protect every watt. Routine checks, troubleshooting and care to keep your system performing.",
    icon: Wrench,
    href: "/services/maintenance-support",
  },
  {
    number: "06",
    title: "Energy consulting",
    description:
      "Start with clarity. Expert load assessments, system advice and a practical plan for going solar.",
    icon: MessageSquareText,
    href: "/services/energy-consulting",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-[#EAE8E6] text-[#14110F] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-12 mb-14 sm:mb-16">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8A4E32] mb-4">
              / 01 — COMPLETE SOLAR SOLUTIONS
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-[-0.03em] leading-[1.06] text-[#14110F]">
              Every way to power
              <br />
              your world.
            </h2>
          </div>

          <p className="max-w-sm text-sm sm:text-[15px] leading-relaxed text-[#5C5652] lg:pb-1">
            From a single home to a growing enterprise, we design, install and
            support solar that fits your life.
          </p>
        </div>

        {/* 3x2 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.number}
                href={service.href}
                className="group relative flex flex-col justify-between rounded-[22px] bg-[#F7F3EE] p-7 sm:p-8 min-h-[270px] border border-transparent hover:border-[#C86D44]/60 hover:shadow-[0_14px_34px_rgba(20,17,15,0.06)] transition-all duration-300"
              >
                {/* Top Icon & Index Row */}
                <div>
                  <div className="flex items-center justify-between mb-9">
                    <div className="text-[#9E5634] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6 stroke-[1.75]" />
                    </div>
                    <span className="text-xs font-medium tracking-wider text-[#8C847E]">
                      {service.number}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl sm:text-[1.35rem] font-semibold tracking-[-0.02em] text-[#14110F] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5F5954]">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Action Link */}
                <div className="mt-8 pt-2 flex items-center justify-between text-xs sm:text-[13px] font-medium text-[#9E5634]">
                  <span>Explore service</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}