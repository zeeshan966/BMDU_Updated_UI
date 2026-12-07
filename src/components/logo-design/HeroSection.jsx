import {
  ArrowRight,
  CheckCircle2,
  PenTool,
  Sparkles,
  WandSparkles,
} from "lucide-react";

const highlights = [
  "Custom Logo Concepts",
  "Modern Brand Identity",
  "Creative Visual Branding",
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#ffffff] px-4 py-12 text-slate-950 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[380px] w-[380px] rounded-full bg-[#0055ff]/[0.10] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-0 h-[320px] w-[320px] rounded-full bg-cyan-500/[0.10] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.04) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage:
            "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Content Column */}
          <div className="flex flex-col items-start lg:col-span-7">
            {/* Top Studio Badge */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-gradient-to-r from-blue-50/90 via-white to-cyan-50/90 px-4 py-1.5 text-xs font-semibold italic text-slate-800 shadow-[0_6px_20px_rgba(0,85,255,0.08)] backdrop-blur-md">
              <span
                aria-hidden="true"
                className="relative flex h-2 w-2 shrink-0"
              >
                <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0055ff]" />
              </span>
              <WandSparkles
                className="h-3.5 w-3.5 shrink-0 text-[#0055ff]"
                aria-hidden="true"
              />
              <span>Logo Design Studio</span>
            </div>

            {/* Heading */}
            <h1 className="mb-4 text-3xl font-bold italic leading-[1.16] tracking-tight text-slate-950 sm:text-4xl lg:text-[46px]">
              Designing Unique{" "}
              <span className="bg-gradient-to-r from-[#0055ff] via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Logos That
              </span>{" "}
              Define Your Brand
            </h1>

            {/* Description */}
            <p className="mb-6 max-w-xl text-sm italic leading-relaxed text-slate-600 sm:text-base">
              BMDU creates modern, strategically crafted logos for businesses
              across India—giving your brand a distinctive identity, stronger
              first impression, and a mark people remember.
            </p>

            {/* Upgraded Interactive CTA Button */}
            <div className="mb-7 w-full sm:w-auto">
              <a
                href="#contact"
                className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#0055ff] via-blue-600 to-cyan-500 p-[2px] shadow-[0_12px_32px_rgba(0,85,255,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(0,85,255,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 sm:w-auto"
              >
                <span className="relative flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#0055ff] via-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold italic text-white transition-all duration-300 group-hover:brightness-110 sm:px-7 sm:text-base">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                  <span>Start Logo Design</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-white/30">
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </span>
                </span>
              </a>
            </div>

            {/* Aligned & Theme-Styled Feature Pills */}
            <div className="grid w-full grid-cols-1 gap-2.5 border-t border-slate-200/80 pt-5 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="group flex items-center gap-2.5 rounded-xl border border-blue-100/90 bg-gradient-to-br from-white via-blue-50/40 to-cyan-50/50 px-3.5 py-2.5 text-xs font-medium italic text-slate-800 shadow-[0_4px_14px_rgba(0,85,255,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300/80 hover:shadow-[0_8px_20px_rgba(0,85,255,0.1)]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#0055ff]/10 to-cyan-500/15 text-[#0055ff] transition-colors duration-300 group-hover:from-[#0055ff] group-hover:to-cyan-500 group-hover:text-white">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image Card Column */}
          <div className="w-full lg:col-span-5">
            <div className="relative rounded-[26px] bg-gradient-to-br from-white via-blue-100 to-cyan-100 p-1.5 shadow-[0_24px_64px_rgba(30,64,175,0.16)]">
              <div className="group relative h-[340px] overflow-hidden rounded-[22px] bg-slate-200 sm:h-[380px] lg:h-[420px]">
                <img
                  src="https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=1200&auto=format&fit=crop"
                  alt="Design studio workspace for creating custom brand identities"
                  className="absolute inset-0 h-full w-full object-cover object-center brightness-105 saturate-115 transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-slate-900/10" />
                <div className="absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/40" />

                {/* Minimal Top Glass Tag */}
                <div className="absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/85 px-3.5 py-1.5 text-xs font-semibold italic text-slate-800 shadow-md backdrop-blur-md">
                  <Sparkles
                    className="h-3.5 w-3.5 shrink-0 text-[#0055ff]"
                    aria-hidden="true"
                  />
                  <span>Creative Identity Studio</span>
                </div>

                {/* Bottom Info Card */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 rounded-2xl border border-white/85 bg-white/90 p-3.5 shadow-xl shadow-slate-900/15 backdrop-blur-xl transition-transform duration-300 group-hover:-translate-y-1 sm:p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0055ff] to-cyan-500 text-white shadow-md shadow-blue-500/25 sm:h-11 sm:w-11">
                        <PenTool className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold italic text-slate-900 sm:text-base">
                          Logo Designing
                        </p>
                        <p className="mt-0.5 truncate text-xs italic text-slate-600">
                          Crafting memorable visual identities
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 border-l border-slate-200 pl-3 text-right">
                      <span className="block text-lg font-bold italic leading-none text-[#0055ff] sm:text-xl">
                        24/7
                      </span>
                      <span className="text-[10px] italic text-slate-600 sm:text-[11px]">
                        Creative Support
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