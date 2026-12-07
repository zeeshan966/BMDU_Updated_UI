import { useEffect, useRef, useState } from "react";
import {
  Rocket,
  Eye,
  Brain,
  Expand,
  Clock,
  WandSparkles,
  ChartLine,
} from "lucide-react";

const features = [
  {
    id: "visual-identity",
    number: "01",
    title: "Memorable Visual Identity",
    icon: Eye,
    rays: "from-[#0055ff]/35 via-cyan-400/25 to-blue-400/30",
    rayBeam: "from-cyan-300/45 via-[#0055ff]/30 to-sky-400/30",
    borderHover: "group-hover:border-[#0055ff]",
    topBar: "from-[#0055ff] via-blue-500 to-cyan-400",
    iconIdle: "bg-blue-50 border-blue-200/80 text-[#0055ff]",
    iconHover:
      "group-hover:from-[#0055ff] group-hover:to-cyan-500 group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-[#0055ff]/25",
    titleHover: "group-hover:text-[#0055ff]",
    description:
      "We create visually impactful logos that customers instantly recognize and remember across every digital and physical touchpoint.",
  },
  {
    id: "strategy-based",
    number: "02",
    title: "Strategy-Based Design",
    icon: Brain,
    rays: "from-cyan-400/35 via-[#0055ff]/25 to-indigo-400/30",
    rayBeam: "from-cyan-300/45 via-sky-500/30 to-[#0055ff]/30",
    borderHover: "group-hover:border-cyan-500",
    topBar: "from-cyan-500 via-sky-500 to-[#0055ff]",
    iconIdle: "bg-cyan-50 border-cyan-200/80 text-cyan-600",
    iconHover:
      "group-hover:from-cyan-500 group-hover:to-[#0055ff] group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-cyan-500/25",
    titleHover: "group-hover:text-cyan-600",
    description:
      "Every design decision is backed by brand positioning strategy, audience psychology, and competitive market analysis.",
  },
  {
    id: "scalable-system",
    number: "03",
    title: "Scalable Design System",
    icon: Expand,
    rays: "from-indigo-500/35 via-[#0055ff]/25 to-cyan-400/25",
    rayBeam: "from-indigo-300/45 via-[#0055ff]/30 to-cyan-300/30",
    borderHover: "group-hover:border-indigo-500",
    topBar: "from-indigo-600 via-[#0055ff] to-cyan-400",
    iconIdle: "bg-indigo-50 border-indigo-200/80 text-indigo-600",
    iconHover:
      "group-hover:from-indigo-600 group-hover:to-[#0055ff] group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-indigo-500/25",
    titleHover: "group-hover:text-indigo-600",
    description:
      "Every logo is engineered and tested to look crisp across websites, mobile apps, packaging, merchandise, and large-format billboards.",
  },
  {
    id: "timeless-branding",
    number: "04",
    title: "Timeless Branding",
    icon: Clock,
    rays: "from-sky-400/35 via-cyan-400/25 to-[#0055ff]/25",
    rayBeam: "from-sky-300/45 via-cyan-400/30 to-blue-500/30",
    borderHover: "group-hover:border-sky-500",
    topBar: "from-sky-500 via-cyan-500 to-[#0055ff]",
    iconIdle: "bg-sky-50 border-sky-200/80 text-sky-600",
    iconHover:
      "group-hover:from-sky-500 group-hover:to-cyan-500 group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-sky-500/25",
    titleHover: "group-hover:text-sky-600",
    description:
      "We avoid short-lived design fads and craft enduring brand marks with long-lasting visual appeal that stays relevant for years.",
  },
  {
    id: "modern-approach",
    number: "05",
    title: "Modern Creative Approach",
    icon: WandSparkles,
    rays: "from-purple-500/35 via-[#0055ff]/25 to-cyan-400/25",
    rayBeam: "from-purple-300/45 via-[#0055ff]/30 to-cyan-300/30",
    borderHover: "group-hover:border-purple-500",
    topBar: "from-purple-600 via-[#0055ff] to-cyan-400",
    iconIdle: "bg-purple-50 border-purple-200/80 text-purple-600",
    iconHover:
      "group-hover:from-purple-600 group-hover:to-[#0055ff] group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-purple-500/25",
    titleHover: "group-hover:text-purple-600",
    description:
      "Our studio blends contemporary design aesthetics with clear brand storytelling to build distinctive identities for ambitious businesses.",
  },
  {
    id: "business-growth",
    number: "06",
    title: "Business Growth Focused",
    icon: ChartLine,
    rays: "from-emerald-400/35 via-cyan-400/25 to-[#0055ff]/25",
    rayBeam: "from-emerald-300/45 via-cyan-400/30 to-[#0055ff]/30",
    borderHover: "group-hover:border-emerald-500",
    topBar: "from-emerald-500 via-cyan-500 to-[#0055ff]",
    iconIdle: "bg-emerald-50 border-emerald-200/80 text-emerald-600",
    iconHover:
      "group-hover:from-emerald-500 group-hover:to-cyan-500 group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-emerald-500/25",
    titleHover: "group-hover:text-emerald-600",
    description:
      "A strong, professional logo builds brand credibility, boosts market visibility, and drives lasting customer engagement and trust.",
  },
];

export default function FeaturesSection() {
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
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="features"
      className="relative overflow-hidden bg-[#ffffff] text-slate-950 py-12 sm:py-16 lg:py-18 px-4 sm:px-6 lg:px-8 border-b border-slate-100"
    >
      {/* Soft Ambient Glows on White Surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-10 h-80 w-80 rounded-full bg-[#0055ff]/[0.07] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-cyan-400/[0.08] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Compact Centered Header Block */}
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/90 px-4 py-1.5 text-xs font-semibold italic text-[#0055ff] shadow-2xs mb-3.5">
            <Rocket className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Smart Design Features</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold italic tracking-tight leading-[1.2] text-slate-950 mb-3">
            Features That Make{" "}
            <span className="bg-gradient-to-r from-[#0055ff] via-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Your Brand Stand Out
            </span>
          </h2>

          <p className="text-xs sm:text-sm lg:text-[15px] italic text-slate-600 leading-relaxed">
            Our logo design approach combines strategy, creativity, scalability,
            and long-term brand thinking to build a visual identity that grows
            in value over time.
          </p>
        </div>

        {/* Compact Sequential Staggered Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 justify-items-center">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            const staggerMs = idx * 150;

            return (
              <div
                key={feature.id}
                style={{
                  transitionDelay: isVisible ? `${staggerMs}ms` : "0ms",
                }}
                className={`group relative w-full max-w-sm rounded-3xl transition-all duration-700 ease-out ${
                  isVisible
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-8 scale-95"
                }`}
              >
                {/* Colorful Rays Aura on Hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-1.5 rounded-[28px] bg-gradient-to-tr ${feature.rays} opacity-0 blur-xl transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-105`}
                />

                {/* Angled Ray Beam on Hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-5 -right-5 h-24 w-24 rotate-12 rounded-full bg-gradient-to-br ${feature.rayBeam} opacity-0 blur-lg transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-125`}
                />

                {/* Main Card with Prominent Hover Border & Lift */}
                <div
                  className={`relative z-10 flex h-full flex-col justify-between overflow-hidden rounded-3xl border-2 border-slate-200/90 bg-gradient-to-br from-white via-blue-50/15 to-cyan-50/20 p-5 sm:p-6 shadow-[0_6px_22px_rgba(15,23,42,0.04)] backdrop-blur-md transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03] group-hover:bg-white group-hover:shadow-2xl group-hover:shadow-blue-900/15 ${feature.borderHover}`}
                >
                  {/* Top Gradient Accent Bar */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r ${feature.topBar} transition-transform duration-500 ease-out group-hover:scale-x-100`}
                  />

                  <div>
                    {/* Top Row: Compact Icon + Index */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl border bg-gradient-to-br transition-all duration-500 ease-out group-hover:scale-110 group-hover:rotate-6 ${feature.iconIdle} ${feature.iconHover}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <span className="text-xl font-extrabold italic text-slate-200 transition-all duration-300 group-hover:scale-110 group-hover:text-blue-300 select-none">
                        {feature.number}
                      </span>
                    </div>

                    {/* Feature Title */}
                    <h3
                      className={`text-lg font-bold italic text-slate-950 mb-2 tracking-tight transition-colors duration-300 ${feature.titleHover}`}
                    >
                      {feature.title}
                    </h3>

                    {/* Feature Description */}
                    <p className="text-xs sm:text-sm italic text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Subtle Bottom Accent Pill */}
                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold italic text-slate-400 group-hover:text-slate-600 transition-colors duration-300">
                    <span>BMDU Brand Standard</span>
                    <span className="h-1.5 w-8 rounded-full bg-slate-200 overflow-hidden">
                      <span
                        className={`block h-full w-3 rounded-full bg-gradient-to-r ${feature.topBar} transition-all duration-500 ease-out group-hover:w-full`}
                      />
                    </span>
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