import { useState } from "react";
import {
  TrendingUp,
  ArrowRight,
  Sparkles,
  X,
  CheckCircle2,
  Layers,
} from "lucide-react";

const caseStudies = [
  {
    id: "corporate-redesign",
    category: "Corporate Logo",
    metric: "+380%",
    metricLabel: "Brand Recall Lift",
    title: "Modern Corporate Logo Redesign",
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
    summary:
      "Designed a modern and professional logo identity that helped the company improve brand trust, recognition, and visual consistency across platforms.",
    challenge:
      "An outdated, cluttered emblem struggled to scale across digital dashboards, investor decks, and corporate signage.",
    solution:
      "Crafted a geometric monogram paired with refined sans-serif typography and a high-contrast cobalt and slate palette.",
    deliverables: [
      "Primary & Secondary Vector Logos",
      "Corporate Brand Guidelines",
      "Stationery & Presentation Kit",
    ],
  },
  {
    id: "startup-identity",
    category: "Startup Branding",
    metric: "+510%",
    metricLabel: "Audience Engagement",
    title: "Creative Startup Logo Identity",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
    summary:
      "Crafted a bold and memorable startup logo system with unique typography and visual concepts that boosted audience engagement and recall.",
    challenge:
      "A fast-growing tech startup needed an iconic app mark and wordmark capable of standing out in a crowded SaaS category.",
    solution:
      "Built a modular symbol system with custom letterforms designed for instant recognition from 16px favicons to billboard banners.",
    deliverables: [
      "Custom Wordmark & App Icon",
      "Responsive Logo Variations",
      "Social & Product Launch Assets",
    ],
  },
  {
    id: "luxury-experience",
    category: "Luxury Brand Logo",
    metric: "+470%",
    metricLabel: "Brand Perception",
    title: "Premium Luxury Logo Experience",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop",
    summary:
      "Developed an elegant luxury logo identity with premium visual aesthetics that elevated customer perception and strengthened brand positioning.",
    challenge:
      "A boutique lifestyle label required a timeless crest and wordmark suitable for embossed packaging and flagship retail spaces.",
    solution:
      "Designed a bespoke high-contrast serif wordmark paired with a minimal architectural crest engineered for print and foil stamping.",
    deliverables: [
      "Bespoke Crest & Wordmark",
      "Packaging & Foil-Stamp Files",
      "Complete Visual Identity Book",
    ],
  },
];

export default function CaseStudiesSection() {
  const [selectedStudy, setSelectedStudy] = useState(null);

  return (
    <section
      id="case-studies"
      className="relative overflow-hidden bg-[#f5f5f7] text-slate-900 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-y border-slate-200/80"
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-10 h-80 w-80 rounded-full bg-blue-200/40 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-10 h-80 w-80 rounded-full bg-cyan-200/40 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1352px]">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-1.5 text-xs sm:text-sm font-bold italic tracking-wider uppercase text-[#0055ff] shadow-2xs mb-5">
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Case Studies</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold italic tracking-tight leading-[1.15] text-slate-900 mb-5">
            Real Logo Design{" "}
            <span className="bg-gradient-to-r from-[#0055ff] via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Success Stories
            </span>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg italic text-slate-600 leading-relaxed max-w-2xl">
            Discover how BMDU helps startups and established businesses build
            credible, memorable brand identities that stand the test of time and
            accelerate business growth.
          </p>
        </div>

        {/* Responsive Cards Grid: Vertical Stack on Mobile -> 2 Col Tablet -> 3 Col Laptop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {caseStudies.map((study) => (
            <article
              key={study.id}
              onClick={() => setSelectedStudy(study)}
              className="group relative h-[440px] sm:h-[470px] rounded-[2rem] bg-slate-950 overflow-hidden cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_24px_48px_rgba(0,85,255,0.22)] hover:-translate-y-1.5 transition-all duration-500"
            >
              {/* Background Image with Smooth Zoom */}
              <img
                src={study.image}
                alt={study.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
              />

              {/* Multi-layered Dark Contrast Overlays */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-slate-950/75 to-transparent" />
              <div className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/15 group-hover:ring-cyan-400/40 transition-all duration-500 pointer-events-none" />

              {/* Top Category & Growth Metric Pills */}
              <div className="absolute top-5 left-5 right-5 sm:top-6 sm:left-6 sm:right-6 flex items-center justify-between gap-2 z-10">
                <span className="inline-flex items-center rounded-full border border-white/20 bg-black/50 backdrop-blur-xl px-3.5 py-1.5 text-[11px] font-bold italic tracking-wider uppercase text-white shadow-sm">
                  {study.category}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0055ff] to-blue-500 px-3.5 py-1.5 text-xs font-bold italic text-white shadow-lg shadow-[#0055ff]/40">
                  <TrendingUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{study.metric}</span>
                </span>
              </div>

              {/* Bottom Content Block: Visible on Mobile, Animated Reveal on Desktop Hover */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 z-10 flex flex-col justify-end">
                <h3 className="text-xl sm:text-2xl font-bold italic tracking-tight text-white leading-snug drop-shadow-md transition-transform duration-500 ease-out lg:group-hover:-translate-y-1">
                  {study.title}
                </h3>

                <div className="mt-3 lg:grid lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] transition-all duration-500 ease-out">
                  <div className="overflow-hidden lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500 lg:delay-75">
                    <p className="text-xs sm:text-sm italic text-slate-200 leading-relaxed line-clamp-3 mb-5">
                      {study.summary}
                    </p>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedStudy(study);
                      }}
                      className="inline-flex items-center gap-3 text-white text-xs sm:text-sm font-bold italic tracking-wide group/btn"
                    >
                      <span>Explore Solution</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/15 backdrop-blur-md transition-all duration-300 group-hover/btn:border-[#0055ff] group-hover/btn:bg-[#0055ff] group-hover/btn:shadow-lg group-hover/btn:shadow-[#0055ff]/50">
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover/btn:-rotate-45"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Details Modal */}
      {selectedStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          onClick={() => setSelectedStudy(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
          >
            {/* Modal Banner */}
            <div className="relative h-52 sm:h-60 w-full bg-slate-900">
              <img
                src={selectedStudy.image}
                alt={selectedStudy.title}
                className="h-full w-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />

              <button
                type="button"
                onClick={() => setSelectedStudy(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-[#0055ff] transition"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-[#0055ff] px-3 py-1 text-[11px] font-bold italic uppercase tracking-wider text-white mb-2">
                    {selectedStudy.category}
                  </span>
                  <h3
                    id="case-study-modal-title"
                    className="text-xl sm:text-2xl font-bold italic text-white"
                  >
                    {selectedStudy.title}
                  </h3>
                </div>

                <div className="rounded-2xl border border-white/15 bg-black/60 backdrop-blur-md px-4 py-2 text-right">
                  <span className="block text-lg font-bold italic text-cyan-400 leading-none">
                    {selectedStudy.metric}
                  </span>
                  <span className="text-[11px] italic text-slate-300">
                    {selectedStudy.metricLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4">
                  <h4 className="text-xs font-bold italic uppercase tracking-wider text-slate-500 mb-1.5">
                    The Challenge
                  </h4>
                  <p className="text-xs sm:text-sm italic text-slate-700 leading-relaxed">
                    {selectedStudy.challenge}
                  </p>
                </div>

                <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4">
                  <h4 className="text-xs font-bold italic uppercase tracking-wider text-[#0055ff] mb-1.5">
                    Our Design Solution
                  </h4>
                  <p className="text-xs sm:text-sm italic text-slate-700 leading-relaxed">
                    {selectedStudy.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-xs font-bold italic uppercase tracking-wider text-slate-900 mb-3">
                  <Layers className="h-4 w-4 text-[#0055ff]" />
                  <span>Key Deliverables</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedStudy.deliverables.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold italic text-slate-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0055ff]" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedStudy(null)}
                  className="w-full sm:w-auto rounded-full border border-slate-300 px-6 py-2.5 text-xs sm:text-sm font-semibold italic text-slate-700 hover:bg-slate-100 transition"
                >
                  Close Preview
                </button>
                <a
                  href="#contact"
                  onClick={() => setSelectedStudy(null)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0055ff] px-6 py-2.5 text-xs sm:text-sm font-semibold italic text-white shadow-md shadow-[#0055ff]/25 hover:brightness-110 transition"
                >
                  <span>Start Similar Project</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}