interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Consult",
    description:
      "We listen, assess your energy needs and understand what matters most.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Your system, thoughtfully engineered around your space and daily usage.",
  },
  {
    number: "03",
    title: "Install",
    description:
      "Precision at every stage, from the first mounting to final safety checks.",
  },
  {
    number: "04",
    title: "Power On",
    description:
      "A confident handover, practical guidance and support for the journey ahead.",
  },
];

function PulseConnector() {
  return (
    <div
      aria-hidden="true"
      className="hidden lg:flex flex-1 items-center px-1"
    >
      <svg
        viewBox="0 0 180 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-7 text-[#A95B37]"
        preserveAspectRatio="none"
      >
        <path
          d="M0 14H82L91 4L89 24L98 14H180"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-[#EAE8E6] text-[#14110F] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-12 mb-16 sm:mb-20">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8A4E32] mb-4">
              / 03 — YOUR JOURNEY TO INDEPENDENCE
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-[-0.03em] leading-[1.06] text-[#14110F]">
              A clear path to
              <br />
              uninterrupted power.
            </h2>
          </div>

          <p className="max-w-xs sm:max-w-sm text-sm sm:text-[15px] leading-relaxed text-[#5C5652] lg:pb-1">
            No guesswork. No unnecessary complexity.
            <br />
            Just four thoughtful steps, handled by one team.
          </p>
        </div>

        {/* 4-Step Horizontal Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-8 lg:gap-0">
          {steps.map((step, index) => (
            <div key={step.number} className="flex flex-col">
              {/* Top Step Badge + Pulse Connector */}
              <div className="flex items-center mb-7">
                <div className="shrink-0 h-16 w-16 rounded-full border border-[#A95B37]/80 bg-[#EAE8E6] flex items-center justify-center text-lg font-medium tracking-tight text-[#8A4E32] transition-colors duration-300 hover:bg-[#9E5634] hover:text-[#F7F3EE]">
                  {step.number}
                </div>

                {index < steps.length - 1 && <PulseConnector />}
              </div>

              {/* Step Copy */}
              <div className="lg:pr-8">
                <h3 className="text-xl sm:text-[1.35rem] font-semibold tracking-[-0.02em] text-[#14110F] mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5F5954]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}