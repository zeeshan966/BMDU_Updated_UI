import { useEffect, useRef, useState } from "react";
import { Search, Map, Sparkles, CheckCircle2, Workflow } from "lucide-react";

const processSteps = [
  {
    step: "01",
    title: "Brand Discovery",
    icon: Search,
    badgeStyle: "bg-sky-50 border-sky-200/80 text-sky-600",
    iconHover:
      "group-hover:bg-gradient-to-br group-hover:from-sky-500 group-hover:to-blue-600 group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-sky-500/25",
    stepHover: "group-hover:text-sky-200",
    titleHover: "group-hover:text-sky-600",
    barColor: "bg-gradient-to-r from-sky-500 to-blue-500",
    rays: "from-sky-400/35 via-blue-500/25 to-cyan-400/30",
    rayBeam: "from-sky-300/40 via-blue-500/30 to-cyan-300/30",
    description:
      "We begin with a thorough exploration of your business values, competitive landscape, target audience, and creative aspirations, building a comprehensive brand brief before sketching a single concept.",
    meta: "Research & Brand Brief",
  },
  {
    step: "02",
    title: "Creative Concepting",
    icon: Map,
    badgeStyle: "bg-indigo-50 border-indigo-200/80 text-indigo-600",
    iconHover:
      "group-hover:bg-gradient-to-br group-hover:from-indigo-600 group-hover:to-[#0055ff] group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-indigo-500/25",
    stepHover: "group-hover:text-indigo-200",
    titleHover: "group-hover:text-indigo-600",
    barColor: "bg-gradient-to-r from-indigo-600 to-[#0055ff]",
    rays: "from-indigo-500/35 via-[#0055ff]/25 to-sky-400/30",
    rayBeam: "from-indigo-300/40 via-[#0055ff]/30 to-cyan-400/30",
    description:
      "Our design team develops multiple distinctive logo concepts across varied typographic approaches, symbolic directions, color systems, and visual styles tailored to your brand identity.",
    meta: "Multiple Original Concepts",
  },
  {
    step: "03",
    title: "Design Refinement",
    icon: Sparkles,
    badgeStyle: "bg-purple-50 border-purple-200/80 text-purple-600",
    iconHover:
      "group-hover:bg-gradient-to-br group-hover:from-purple-600 group-hover:to-indigo-600 group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-purple-500/25",
    stepHover: "group-hover:text-purple-200",
    titleHover: "group-hover:text-purple-600",
    barColor: "bg-gradient-to-r from-purple-600 to-indigo-500",
    rays: "from-purple-500/35 via-indigo-500/25 to-pink-400/25",
    rayBeam: "from-purple-300/40 via-indigo-500/30 to-pink-300/30",
    description:
      "We refine your selected logo concept by fine-tuning proportions, color harmony, typography, and scalability until every detail looks balanced and sharp across every medium.",
    meta: "Proportions & Polish",
  },
  {
    step: "04",
    title: "Final Delivery",
    icon: CheckCircle2,
    badgeStyle: "bg-pink-50 border-pink-200/80 text-pink-600",
    iconHover:
      "group-hover:bg-gradient-to-br group-hover:from-pink-600 group-hover:to-rose-500 group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-pink-500/25",
    stepHover: "group-hover:text-pink-200",
    titleHover: "group-hover:text-pink-600",
    barColor: "bg-gradient-to-r from-pink-600 to-cyan-500",
    rays: "from-pink-500/35 via-cyan-400/25 to-[#0055ff]/25",
    rayBeam: "from-pink-300/40 via-cyan-400/30 to-[#0055ff]/30",
    description:
      "We deliver a complete logo kit with essential file formats (AI, EPS, SVG, PNG, and PDF), color variations, size adaptations, and brand usage guidelines ready for immediate launch.",
    meta: "AI • EPS • SVG • PNG • PDF",
  },
];

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative overflow-hidden bg-[#f8fafc] text-slate-900 py-14 sm:py-18 lg:py-20 px-4 sm:px-6 lg:px-8 border-y border-slate-200/70"
    >
      {/* Subtle Architectural Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_55%,transparent_100%)] opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-[1352px]">
        {/* Compact Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-12 lg:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50 px-4 py-1.5 text-xs font-bold italic tracking-wide text-[#0055ff] shadow-2xs mb-3.5">
            <Workflow className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Our Logo Design Process</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold italic tracking-tight leading-[1.2] text-slate-900 mb-3">
            Simple &amp; Creative{" "}
            <span className="bg-gradient-to-r from-[#0055ff] via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Logo Design Process
            </span>
          </h2>

          <p className="text-sm sm:text-[15px] italic text-slate-600 leading-relaxed">
            At BMDU, our proven logo design service process ensures every logo
            we deliver is strategically grounded, creatively distinctive, and
            ready to represent your brand with impact across every platform.
          </p>
        </div>

        {/* Sequential Staggered Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((item, idx) => {
            const Icon = item.icon;
            const staggerMs = idx * 180;

            return (
              <div
                key={item.step}
                style={{
                  transitionDelay: isVisible ? `${staggerMs}ms` : "0ms",
                }}
                className={`group relative rounded-2xl transition-all duration-700 ease-out ${
                  isVisible
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-10 scale-95"
                }`}
              >
                {/* Colorful Rays Aura on Hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-1.5 rounded-[22px] bg-gradient-to-tr ${item.rays} opacity-0 blur-xl transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-105`}
                />

                {/* Angled Ray Beam on Hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-5 -right-5 h-24 w-24 rotate-12 rounded-full bg-gradient-to-br ${item.rayBeam} opacity-0 blur-lg transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-125`}
                />

                {/* Main Card */}
                <div className="relative z-10 flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-xs backdrop-blur-md transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03] group-hover:border-blue-300/80 group-hover:shadow-2xl group-hover:shadow-blue-900/15">
                  <div>
                    {/* Step Number & Icon */}
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <span
                        className={`text-4xl sm:text-5xl font-extrabold italic leading-none text-slate-200/90 transition-all duration-300 select-none group-hover:scale-105 ${item.stepHover}`}
                      >
                        {item.step}
                      </span>

                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-500 ease-out group-hover:scale-110 group-hover:rotate-6 shadow-2xs ${item.badgeStyle} ${item.iconHover}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    {/* Step Title */}
                    <h3
                      className={`text-xl font-bold italic tracking-tight text-slate-900 mb-3 transition-colors duration-300 ${item.titleHover}`}
                    >
                      {item.title}
                    </h3>

                    {/* Step Description */}
                    <p className="text-xs sm:text-sm italic text-slate-600 leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Deliverable Label & Expanding Accent Bar */}
                  <div>
                    <p className="text-[11px] font-semibold italic text-slate-500 mb-3">
                      {item.meta}
                    </p>
                    <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full w-12 rounded-full transition-all duration-500 ease-out group-hover:w-full ${item.barColor}`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}