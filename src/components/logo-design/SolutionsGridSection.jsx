import { useEffect, useRef, useState } from "react";
import {
  PenTool,
  Box,
  Layers,
  Crown,
  Package,
  Rocket,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const logoSolutions = [
  {
    id: "custom",
    title: "Custom Logo Design",
    subtitle: "Tailored From Scratch",
    icon: PenTool,
    rays: "from-[#0055ff]/35 via-cyan-400/25 to-blue-400/30",
    rayBeam: "from-cyan-300/45 via-[#0055ff]/30 to-sky-400/30",
    topBar: "from-[#0055ff] via-blue-500 to-cyan-400",
    borderHover: "group-hover:border-[#0055ff]",
    detail:
      "Bespoke logo concepts crafted around your brand story, industry positioning, and long-term vision with full vector ownership.",
  },
  {
    id: "3d-logo",
    title: "3D Logo Design",
    subtitle: "Depth & Dimension",
    icon: Box,
    rays: "from-cyan-400/35 via-[#0055ff]/25 to-indigo-400/30",
    rayBeam: "from-cyan-300/45 via-sky-500/30 to-[#0055ff]/30",
    topBar: "from-cyan-500 via-sky-500 to-[#0055ff]",
    borderHover: "group-hover:border-cyan-500",
    detail:
      "Modern dimensional marks with realistic lighting, depth, and clean flat-compatible variants for digital media and motion graphics.",
  },
  {
    id: "minimal",
    title: "Minimal Logo Design",
    subtitle: "Clean & Timeless",
    icon: Layers,
    rays: "from-indigo-500/35 via-[#0055ff]/25 to-cyan-400/25",
    rayBeam: "from-indigo-300/45 via-[#0055ff]/30 to-cyan-300/30",
    topBar: "from-indigo-600 via-[#0055ff] to-cyan-400",
    borderHover: "group-hover:border-indigo-500",
    detail:
      "Geometric, uncluttered visual marks engineered for instant recognition across mobile app icons, websites, and signage.",
  },
  {
    id: "brand-identity",
    title: "Brand Identity Design",
    subtitle: "Complete Visual System",
    icon: Crown,
    rays: "from-sky-400/35 via-cyan-400/25 to-[#0055ff]/25",
    rayBeam: "from-sky-300/45 via-cyan-400/30 to-blue-500/30",
    topBar: "from-sky-500 via-cyan-500 to-[#0055ff]",
    borderHover: "group-hover:border-sky-500",
    detail:
      "Comprehensive brand guidelines covering logo variations, typography pairings, color palettes, and real-world usage rules.",
  },
  {
    id: "packaging",
    title: "Packaging Design",
    subtitle: "Shelf-Ready Impact",
    icon: Package,
    rays: "from-purple-500/35 via-[#0055ff]/25 to-cyan-400/25",
    rayBeam: "from-purple-300/45 via-[#0055ff]/30 to-cyan-300/30",
    topBar: "from-purple-600 via-[#0055ff] to-cyan-400",
    borderHover: "group-hover:border-purple-500",
    detail:
      "Print-ready labels, boxes, and product packaging systems aligned seamlessly with your core logo and brand aesthetics.",
  },
  {
    id: "startup",
    title: "Startup Branding",
    subtitle: "Launch-Ready Kits",
    icon: Rocket,
    rays: "from-emerald-400/35 via-cyan-400/25 to-[#0055ff]/25",
    rayBeam: "from-emerald-300/45 via-cyan-400/30 to-[#0055ff]/30",
    topBar: "from-emerald-500 via-cyan-500 to-[#0055ff]",
    borderHover: "group-hover:border-emerald-500",
    detail:
      "Fast, scalable brand launch packages built for early-stage startups preparing for product release, pitch decks, and growth.",
  },
];

export default function SolutionsGridSection() {
  const [activeId, setActiveId] = useState("custom");
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const activeSolution =
    logoSolutions.find((item) => item.id === activeId) || logoSolutions[0];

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
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="industries"
      className="relative overflow-hidden bg-[#ffffff] text-slate-950 py-12 sm:py-16 lg:py-18 px-4 sm:px-6 lg:px-8 border-t border-slate-100"
    >
      {/* Subtle Ambient Accent on White */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[540px] rounded-full bg-[#0055ff]/[0.07] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1352px]">
        {/* Compact Centered Header */}
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/90 px-4 py-1.5 text-xs font-bold italic text-[#0055ff] shadow-2xs mb-3.5">
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Complete Identity Suite</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold italic tracking-tight leading-[1.2] text-slate-950 mb-3">
            Logo Design Solutions{" "}
            <span className="bg-gradient-to-r from-[#0055ff] via-blue-500 to-cyan-400 bg-clip-text text-transparent">
              We Offer
            </span>
          </h2>

          <p className="text-xs sm:text-sm lg:text-[15px] italic text-slate-600 leading-relaxed">
            As a full-service logo design studio, BMDU delivers a complete
            range of visual identity solutions tailored for businesses at every
            stage of growth.
          </p>
        </div>

        {/* Sequential Staggered Grid: 1 -> 2 -> 3 -> 6 Cols */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {logoSolutions.map((solution, idx) => {
            const Icon = solution.icon;
            const isActive = solution.id === activeId;
            const staggerMs = idx * 130;

            return (
              <div
                key={solution.id}
                style={{
                  transitionDelay: isVisible ? `${staggerMs}ms` : "0ms",
                }}
                className={`group relative rounded-[24px] transition-all duration-700 ease-out ${
                  isVisible
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-8 scale-95"
                }`}
              >
                {/* Colorful Rays Aura on Hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-1.5 rounded-[28px] bg-gradient-to-tr ${solution.rays} opacity-0 blur-xl transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-105`}
                />

                {/* Angled Ray Beam on Hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-4 -right-4 h-20 w-20 rotate-12 rounded-full bg-gradient-to-br ${solution.rayBeam} opacity-0 blur-lg transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-125`}
                />

                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveId(solution.id)}
                  className={`relative z-10 flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[24px] p-5 text-center backdrop-blur-md transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0055ff] ${
                    isActive
                      ? "bg-white border-2 border-[#0055ff] shadow-xl shadow-blue-900/10"
                      : "bg-gradient-to-br from-white via-blue-50/15 to-cyan-50/20 border-2 border-slate-200/90 hover:bg-white shadow-[0_6px_20px_rgba(15,23,42,0.04)] hover:shadow-2xl hover:shadow-blue-900/15 " +
                        solution.borderHover
                  }`}
                >
                  {/* Top Gradient Accent Bar */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r ${solution.topBar} transition-transform duration-500 ease-out ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />

                  {/* Icon Container */}
                  <div
                    className={`mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-500 ease-out group-hover:scale-110 group-hover:rotate-6 ${
                      isActive
                        ? "bg-gradient-to-br from-[#0055ff] to-cyan-500 text-white border-transparent shadow-md shadow-[#0055ff]/30"
                        : "bg-blue-50 border-blue-200/70 text-[#0055ff] group-hover:bg-gradient-to-br group-hover:from-[#0055ff] group-hover:to-cyan-500 group-hover:text-white group-hover:border-transparent"
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  {/* Card Title */}
                  <h3
                    className={`text-sm sm:text-[15px] font-bold italic leading-snug transition-colors duration-300 ${
                      isActive
                        ? "text-[#0055ff]"
                        : "text-slate-950 group-hover:text-[#0055ff]"
                    }`}
                  >
                    {solution.title}
                  </h3>

                  {/* Subtle Subtitle */}
                  <span className="mt-1 text-[11px] italic text-slate-500">
                    {solution.subtitle}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Interactive Selected Solution Preview Bar */}
        <div className="mt-8 sm:mt-10 rounded-2xl border border-blue-200/80 bg-gradient-to-r from-blue-50/80 via-white to-cyan-50/70 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-all duration-500">
          <div className="space-y-1">
            <div className="text-xs font-bold italic uppercase tracking-wider text-[#0055ff]">
              Selected Solution — {activeSolution.title}
            </div>
            <p className="text-xs sm:text-sm italic text-slate-700 leading-relaxed max-w-3xl">
              {activeSolution.detail}
            </p>
          </div>

          <a
            href="#contact"
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0055ff] to-cyan-500 px-6 py-3 text-xs sm:text-sm font-semibold italic text-white shadow-md shadow-[#0055ff]/25 hover:brightness-110 transition-all duration-300 hover:-translate-y-0.5"
          >
            <span>Get This Solution</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}