import { useEffect, useRef, useState } from "react";
import { Rocket, PenTool, Lightbulb, Layers, Award, Check } from "lucide-react";

const reasons = [
  {
    id: "custom-designs",
    step: "01",
    title: "100% Custom Designs",
    highlight: "Zero Templates",
    icon: PenTool,
    accent: "blue",
    description:
      "Every logo we deliver is crafted from scratch around your brand identity, industry positioning, and business goals—with zero templates or generic shortcuts.",
  },
  {
    id: "creative-concepts",
    step: "02",
    title: "Creative Concepts",
    highlight: "Strategic Thinking",
    icon: Lightbulb,
    accent: "cyan",
    description:
      "Our designers combine visual artistry with strategic brand thinking to deliver memorable logo concepts that resonate deeply with your target audience.",
  },
  {
    id: "brand-support",
    step: "03",
    title: "Complete Brand Support",
    highlight: "End-to-End System",
    icon: Layers,
    accent: "indigo",
    description:
      "From initial concept sketches to full brand identity guidelines, we equip your business with everything needed for a consistent presence across all channels.",
  },
  {
    id: "professional-quality",
    step: "04",
    title: "Professional Quality",
    highlight: "Print & Web Ready",
    icon: Award,
    accent: "emerald",
    description:
      "Every logo comes in scalable, industry-standard vector and raster formats optimized for websites, mobile apps, social media, packaging, and large-format print.",
  },
];

const accentStyles = {
  blue: {
    rays: "from-[#0055ff]/35 via-cyan-400/25 to-indigo-500/30",
    topBar: "from-[#0055ff] via-blue-500 to-cyan-400",
    iconIdle: "bg-blue-50 text-[#0055ff] border-blue-100",
    iconHover:
      "group-hover:from-[#0055ff] group-hover:via-blue-600 group-hover:to-cyan-500 group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-[#0055ff]/30",
    titleHover: "group-hover:text-[#0055ff]",
    badge: "bg-blue-50 text-[#0055ff]",
  },
  cyan: {
    rays: "from-cyan-400/35 via-[#0055ff]/25 to-sky-400/30",
    topBar: "from-cyan-500 via-sky-500 to-[#0055ff]",
    iconIdle: "bg-cyan-50 text-cyan-600 border-cyan-100",
    iconHover:
      "group-hover:from-cyan-500 group-hover:via-sky-500 group-hover:to-[#0055ff] group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-cyan-500/30",
    titleHover: "group-hover:text-cyan-600",
    badge: "bg-cyan-50 text-cyan-700",
  },
  indigo: {
    rays: "from-indigo-500/35 via-[#0055ff]/25 to-fuchsia-400/25",
    topBar: "from-indigo-600 via-[#0055ff] to-cyan-400",
    iconIdle: "bg-indigo-50 text-indigo-600 border-indigo-100",
    iconHover:
      "group-hover:from-indigo-600 group-hover:via-[#0055ff] group-hover:to-cyan-500 group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-indigo-500/30",
    titleHover: "group-hover:text-indigo-600",
    badge: "bg-indigo-50 text-indigo-700",
  },
  emerald: {
    rays: "from-emerald-400/30 via-cyan-400/25 to-[#0055ff]/25",
    topBar: "from-emerald-500 via-cyan-500 to-[#0055ff]",
    iconIdle: "bg-emerald-50 text-emerald-600 border-emerald-100",
    iconHover:
      "group-hover:from-emerald-500 group-hover:via-cyan-500 group-hover:to-[#0055ff] group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-emerald-500/30",
    titleHover: "group-hover:text-emerald-600",
    badge: "bg-emerald-50 text-emerald-700",
  },
};

export default function WhyChooseUsSection() {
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
      id="why-choose-us"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/60 to-white text-slate-900 py-14 sm:py-18 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-100"
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-10 h-80 w-80 rounded-full bg-blue-100/70 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-cyan-100/70 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1352px]">
        {/* Compact Centered Header Block */}
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12 lg:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/90 px-4 py-1.5 text-xs font-bold italic text-[#0055ff] shadow-2xs mb-4">
            <Rocket className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Why Choose Us</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold italic tracking-tight leading-[1.2] text-slate-900 mb-3.5">
            Why Choose BMDU for{" "}
            <span className="bg-gradient-to-r from-[#0055ff] via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Your Logo Design?
            </span>
          </h2>

          <p className="text-sm sm:text-[15px] italic text-slate-600 leading-relaxed">
            As a pioneer in logo design solutions, BMDU crafts distinctive brand
            marks engineered to build instant recognition and set your business
            apart from competitors.
          </p>
        </div>

        {/* Sequential Staggered Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            const style = accentStyles[item.accent];
            const staggerMs = idx * 180;

            return (
              <div
                key={item.id}
                style={{
                  transitionDelay: isVisible ? `${staggerMs}ms` : "0ms",
                }}
                className={`group relative rounded-[28px] transition-all duration-700 ease-out ${
                  isVisible
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-10 scale-95"
                }`}
              >
                {/* Colorful Rays Aura on Hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-1.5 rounded-[32px] bg-gradient-to-tr ${style.rays} opacity-0 blur-xl transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-105`}
                />

                {/* Angled Ray Beams */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 -right-6 h-24 w-24 rotate-12 rounded-full bg-gradient-to-br from-cyan-300/40 via-[#0055ff]/30 to-fuchsia-400/30 opacity-0 blur-lg transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-125"
                />

                {/* Main Interactive Card */}
                <div className="relative z-10 flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-slate-200/90 bg-white/95 p-6 sm:p-7 shadow-sm backdrop-blur-md transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03] group-hover:border-blue-300/80 group-hover:shadow-2xl group-hover:shadow-blue-900/15">
                  {/* Top Gradient Accent Bar */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1.5 origin-left scale-x-0 bg-gradient-to-r ${style.topBar} transition-transform duration-500 ease-out group-hover:scale-x-100`}
                  />

                  <div>
                    {/* Top Row: Animated Icon + Step Number */}
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl border bg-gradient-to-br transition-all duration-500 ease-out group-hover:scale-110 group-hover:rotate-6 ${style.iconIdle} ${style.iconHover}`}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>

                      <span className="text-2xl font-extrabold italic text-slate-200 transition-all duration-300 group-hover:scale-110 group-hover:text-blue-300 select-none">
                        {item.step}
                      </span>
                    </div>

                    {/* Card Title */}
                    <h3
                      className={`text-lg sm:text-xl font-bold italic text-slate-900 mb-2.5 transition-colors duration-300 ${style.titleHover}`}
                    >
                      {item.title}
                    </h3>

                    {/* Card Description */}
                    <p className="text-xs sm:text-sm italic text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Feature Pill */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold italic text-slate-700">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 ${style.badge}`}
                    >
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{item.highlight}</span>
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