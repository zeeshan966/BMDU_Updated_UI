import {
  WandSparkles,
  PenTool,
  Star,
  Eye,
  Zap,
  Award,
  Palette,
} from "lucide-react";

const brandPillars = [
  {
    id: "what-is-logo",
    title: "What Is Logo Design?",
    icon: PenTool,
    description:
      "Logo design is the strategic and creative process of developing a visual symbol that authentically represents your company's identity, values, and personality in a single, memorable mark.",
  },
  {
    id: "importance",
    title: "Importance of Logos",
    icon: Star,
    description:
      "A professionally crafted logo presents your organization as credible, trustworthy, and established—attracting clients, investors, and long-term business partners.",
  },
  {
    id: "recognition",
    title: "Brand Recognition",
    icon: Eye,
    description:
      "An effective logo makes your brand unforgettable by giving customers an instant way to identify your products and services across digital and physical touchpoints.",
  },
  {
    id: "first-impression",
    title: "First Impression Impact",
    icon: Zap,
    description:
      "Your logo is often the very first interaction people have with your business. At BMDU, we ensure that first impression is sharp, authentic, and built to last.",
  },
];

export default function AboutLogoSection() {
  return (
    <section
      id="about-logo"
      className="relative overflow-hidden bg-[#ffffff] text-slate-950 py-14 sm:py-18 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-100"
    >
      {/* Soft Ambient Glows on White Surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-0 h-[380px] w-[380px] rounded-full bg-[#0055ff]/[0.07] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-0 h-[380px] w-[380px] rounded-full bg-cyan-400/[0.08] blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1352px]">
        <div className="flex flex-col lg:grid lg:grid-cols-12 lg:items-center gap-10 lg:gap-12">
          {/* Left 7 Columns: Heading, Narrative & Compact Slow-Transition Pillar Cards */}
          <div className="w-full lg:col-span-7 flex flex-col items-start">
            {/* Section Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-gradient-to-r from-blue-50/90 via-white to-cyan-50/90 px-4 py-1.5 text-xs font-semibold italic text-[#0055ff] shadow-[0_4px_16px_rgba(0,85,255,0.06)] mb-5">
              <WandSparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>About Logo Design</span>
            </div>

            {/* Section Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold italic tracking-tight leading-[1.16] text-slate-950 mb-4">
              Building Memorable{" "}
              <span className="bg-gradient-to-r from-[#0055ff] via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Brand Identities
              </span>
            </h2>

            {/* Lead Paragraph */}
            <p className="text-sm sm:text-base italic text-slate-600 leading-relaxed max-w-xl mb-7">
              Your logo is the cornerstone of your brand image. It represents
              everything your company stands for—serving as a visual symbol of
              credibility, trust, and instant recognition in a competitive
              market.
            </p>

            {/* Compact Pillar Cards with Gentle, Slow Hover Motion */}
            <div className="w-full max-w-2xl space-y-3.5">
              {brandPillars.map((pillar) => {
                const Icon = pillar.icon;

                return (
                  <div
                    key={pillar.id}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-blue-50/20 to-cyan-50/25 p-4 sm:p-5 shadow-[0_6px_22px_rgba(15,23,42,0.04)] transition-all duration-700 ease-in-out hover:translate-x-1.5 hover:-translate-y-0.5 hover:border-blue-300/90 hover:from-blue-50/60 hover:via-white hover:to-cyan-50/60 hover:shadow-[0_14px_32px_rgba(0,85,255,0.10)]"
                  >
                    <div className="flex flex-col sm:flex-row items-start gap-3.5 sm:gap-4">
                      {/* Soft-Animated Icon Container */}
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-200/70 bg-gradient-to-br from-[#0055ff]/10 to-cyan-400/15 text-[#0055ff] transition-all duration-700 ease-in-out group-hover:scale-105 group-hover:from-[#0055ff] group-hover:to-cyan-500 group-hover:text-white group-hover:shadow-md group-hover:shadow-blue-500/20">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>

                      {/* Card Content */}
                      <div className="min-w-0">
                        <h3 className="text-base sm:text-lg font-bold italic text-slate-900 mb-1 transition-colors duration-500 ease-in-out group-hover:text-[#0055ff]">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-sm italic text-slate-600 leading-relaxed transition-colors duration-500 ease-in-out group-hover:text-slate-700">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 5 Columns: High-Quality Visual Showcase Card */}
          <div className="w-full lg:col-span-5">
            <div className="relative rounded-[28px] bg-gradient-to-br from-blue-100/90 via-white to-cyan-100/90 p-1.5 shadow-[0_22px_60px_rgba(15,23,42,0.12)] group">
              <div className="relative rounded-[24px] overflow-hidden bg-slate-100 h-[400px] sm:h-[480px] lg:h-[560px]">
                {/* High-Resolution Image with Smooth Slow Zoom */}
                <img
                  src="https://images.unsplash.com/photo-1626785774573-4b799315345d?q=90&w=1600&auto=format&fit=crop"
                  alt="Creative Brand Identity and Logo Design"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center contrast-105 saturate-110 transition-transform duration-1000 ease-in-out group-hover:scale-105"
                />

                {/* Balanced Contrast Vignette for Crisp Glass Cards */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-slate-900/20" />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/40 rounded-[24px]" />

                {/* Top Floating Glass Card */}
                <div className="absolute top-4 left-4 right-4 sm:right-auto z-10 rounded-2xl border border-white/80 bg-white/90 backdrop-blur-xl p-3.5 sm:p-4 shadow-lg transition-transform duration-700 ease-in-out group-hover:-translate-y-1">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0055ff] to-cyan-500 text-white shadow-md shadow-blue-500/20">
                      <Palette className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-base font-bold italic text-slate-900 truncate">
                        Modern Branding
                      </h4>
                      <p className="text-[11px] sm:text-xs italic text-slate-600 truncate">
                        Clean • Minimal • Impactful
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Floating Metric Card */}
                <div className="absolute bottom-4 left-4 right-4 z-10 rounded-2xl border border-white/85 bg-white/92 backdrop-blur-xl p-4 sm:p-5 shadow-xl transition-transform duration-700 ease-in-out group-hover:-translate-y-1">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0055ff]/12 to-cyan-400/20 border border-blue-200/70 text-[#0055ff]">
                        <Award className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-slate-900 font-bold italic text-sm sm:text-base truncate">
                          Creative Logo Concepts
                        </p>
                        <p className="text-slate-600 italic text-xs mt-0.5 truncate">
                          Unique • Modern • Professional
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0 pl-3 border-l border-slate-200">
                      <span className="block text-xl sm:text-2xl font-bold italic text-[#0055ff] leading-none">
                        100%
                      </span>
                      <span className="text-[11px] italic text-slate-600">
                        Original
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}