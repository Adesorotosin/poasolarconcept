interface TestimonialItem {
  tag: string;
  quote: string;
  headline: string;
  category: string;
}

const testimonials: TestimonialItem[] = [
  {
    tag: "SAMPLE STORY",
    quote:
      "“The house stays quiet, the essentials stay on, and we no longer plan our evening around the generator.”",
    headline: "For the everyday moments",
    category: "Residential solar",
  },
  {
    tag: "SAMPLE STORY",
    quote:
      "“A clear plan, a tidy installation and a team that explained what we were paying for. That made the difference.”",
    headline: "For confidence from day one",
    category: "Installation experience",
  },
  {
    tag: "SAMPLE STORY",
    quote:
      "“Our focus is on the business, not the next power cut. That peace of mind has changed the way we work.”",
    headline: "For business without pause",
    category: "Commercial solar",
  },
];

function TestimonialCards() {
  return (
    <div className="testimonial-marquee-group">
      {testimonials.map((item) => (
        <article
          key={item.headline}
          className="testimonial-marquee-card flex flex-col justify-between rounded-[24px] bg-white p-8 sm:p-9 shadow-[0_14px_38px_rgba(20,17,15,0.03)] border border-[#EDE7DF] transition-transform duration-300 hover:-translate-y-1"
        >
          <div>
            <div className="flex items-start justify-between gap-4 mb-9">
              <span
                aria-hidden="true"
                className="font-serif text-5xl leading-none font-bold text-[#B55E37] select-none"
              >
                “
              </span>
              <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8C847E] pt-1">
                {item.tag}
              </span>
            </div>

            <blockquote className="text-base sm:text-[17px] font-medium leading-[1.55] tracking-[-0.01em] text-[#14110F]">
              {item.quote}
            </blockquote>
          </div>

          <div className="mt-9 pt-6 border-t border-[#ECE7E1]">
            <p className="text-xs sm:text-[13.5px] font-semibold text-[#14110F]">
              {item.headline}
            </p>
            <p className="mt-1 text-xs text-[#8C847E]">{item.category}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-[#F7F3EE] text-[#14110F] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-12 mb-14 sm:mb-16">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8A4E32] mb-4">
              / 06 — LIFE ON THE BRIGHTER SIDE
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-[-0.03em] leading-[1.06] text-[#14110F]">
              Power you feel.
              <br />
              Peace of mind you keep.
            </h2>
          </div>

          <p className="max-w-sm text-sm sm:text-[15px] leading-relaxed text-[#5C5652] lg:pb-1">
            Because reliable energy is about more than watts.
            <br />
            It’s about what you can do with them.
          </p>
        </div>

        <div
          className="testimonial-marquee"
          aria-label="Illustrative customer stories"
        >
          <div className="testimonial-marquee-track">
            <TestimonialCards />
            <div className="testimonial-marquee-group" aria-hidden="true">
              {testimonials.map((item) => (
                <article
                  key={item.headline}
                  className="testimonial-marquee-card flex flex-col justify-between rounded-[24px] bg-white p-8 sm:p-9 shadow-[0_14px_38px_rgba(20,17,15,0.03)] border border-[#EDE7DF]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-9">
                      <span
                        aria-hidden="true"
                        className="font-serif text-5xl leading-none font-bold text-[#B55E37] select-none"
                      >
                        “
                      </span>
                      <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8C847E] pt-1">
                        {item.tag}
                      </span>
                    </div>
                    <blockquote className="text-base sm:text-[17px] font-medium leading-[1.55] tracking-[-0.01em] text-[#14110F]">
                      {item.quote}
                    </blockquote>
                  </div>
                  <div className="mt-9 pt-6 border-t border-[#ECE7E1]">
                    <p className="text-xs sm:text-[13.5px] font-semibold text-[#14110F]">
                      {item.headline}
                    </p>
                    <p className="mt-1 text-xs text-[#8C847E]">
                      {item.category}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
