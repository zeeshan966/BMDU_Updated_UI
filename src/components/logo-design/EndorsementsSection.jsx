import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Star,
  Quote,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const endorsements = [
  {
    id: "story-01",
    index: "Story 01",
    quote:
      "BMDU fulfilled our dream by building a top-tier digital platform. Their engineering team is exceptionally innovative, punctual, and seamlessly accommodates our rapid business growth across all digital touchpoints.",
    author: "Rakesh Handa (Director)",
    initials: "RH",
    avatar:
      "https://res.cloudinary.com/w5dgn4iu/image/upload/v1787751786/bmdu_assets/homepage/testimonial-rakesh-handa-bmdu.webp",
    tag: "Growth & Innovation",
    featured: false,
    rays: "from-[#0055ff]/30 via-cyan-400/20 to-blue-400/25",
    rayBeam: "from-cyan-300/40 via-[#0055ff]/25 to-sky-400/25",
    borderHover: "hover:border-[#0055ff]",
    topBar: "from-[#0055ff] via-blue-500 to-cyan-400",
  },
  {
    id: "story-02",
    index: "Story 02",
    quote:
      "Cooperating with BMDU as our digital partner has been a real game-changer for our organization. The BMDU team is a rare mix of high design creativity and technical reliability. They delivered on time, exceeding all our performance benchmarks within just six months.",
    author: "Aneesh Singhla (Director)",
    initials: "AS",
    avatar:
      "https://res.cloudinary.com/w5dgn4iu/image/upload/v1787751787/bmdu_assets/homepage/testimonial-aneesh-singhla-bmdu.webp",
    tag: "Creativity & Reliability",
    featured: true,
    rays: "from-cyan-400/35 via-[#0055ff]/25 to-indigo-400/30",
    rayBeam: "from-cyan-300/45 via-sky-500/30 to-[#0055ff]/30",
    borderHover: "hover:border-cyan-500",
    topBar: "from-cyan-500 via-sky-500 to-[#0055ff]",
  },
  {
    id: "story-03",
    index: "Story 03",
    quote:
      "Thanks to BMDU, our corporate web presence finally stands out in the industry. Their strategic SEO expertise improved our search rankings by 300%, built deep client trust, and delivered consistent, measurable lead growth.",
    author: "D. K. Mittal (Director)",
    initials: "DM",
    avatar:
      "https://res.cloudinary.com/w5dgn4iu/image/upload/v1787751787/bmdu_assets/homepage/testimonial-dk-mittal-bmdu.webp",
    tag: "SEO & Growth",
    featured: false,
    rays: "from-indigo-500/30 via-[#0055ff]/20 to-cyan-400/25",
    rayBeam: "from-indigo-300/40 via-[#0055ff]/25 to-cyan-300/25",
    borderHover: "hover:border-indigo-500",
    topBar: "from-indigo-600 via-[#0055ff] to-cyan-400",
  },
  {
    id: "story-04",
    index: "Story 04",
    quote:
      "Partnering with BMDU for our custom application development and multi-channel SEO campaign was the best digital investment we made. They executed every single requirement flawlessly, acting like a true extension of our own internal team.",
    author: "Samarjyoti Mukharji (Marketing Head)",
    initials: "SM",
    avatar:
      "https://res.cloudinary.com/w5dgn4iu/image/upload/v1787751788/bmdu_assets/homepage/testimonial-samarjyoti-mukharji-bmdu.webp",
    tag: "Mobile App & SEO",
    featured: true,
    rays: "from-purple-500/30 via-[#0055ff]/20 to-cyan-400/25",
    rayBeam: "from-purple-300/40 via-[#0055ff]/25 to-cyan-300/25",
    borderHover: "hover:border-purple-500",
    topBar: "from-purple-600 via-[#0055ff] to-cyan-400",
  },
  {
    id: "story-05",
    index: "Story 05",
    quote:
      "BMDU helped our enterprise rank on Google's first page remarkably fast. Their comprehensive search strategy boosted our high-intent organic traffic, expanded our customer base, and established sustainable long-term online authority.",
    author: "Varun Prajapati (Marketing Head)",
    initials: "VP",
    avatar:
      "https://res.cloudinary.com/w5dgn4iu/image/upload/v1787751790/bmdu_assets/homepage/testimonial-varun-prajapati-bmdu.webp",
    tag: "Organic Search & Leads",
    featured: false,
    rays: "from-emerald-400/30 via-cyan-400/20 to-[#0055ff]/25",
    rayBeam: "from-emerald-300/40 via-cyan-400/25 to-[#0055ff]/25",
    borderHover: "hover:border-emerald-500",
    topBar: "from-emerald-500 via-cyan-500 to-[#0055ff]",
  },
];

export default function EndorsementsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedAvatars, setFailedAvatars] = useState({});
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const totalStories = endorsements.length;
  const progressRatio = (activeIndex + 1) / totalStories;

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

  const handlePrev = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => Math.min(totalStories - 1, prev + 1));
  };

  const visibleDesktopCards = [0, 1, 2].map(
    (offset) => endorsements[(activeIndex + offset) % totalStories]
  );

  return (
    <section
      ref={sectionRef}
      id="endorsements"
      aria-labelledby="endorsements-title"
      className="relative overflow-hidden bg-[#ffffff] text-slate-950 py-14 sm:py-18 lg:py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-100"
    >
      {/* Ambient Background Glows on White */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-0 h-[400px] w-[400px] rounded-full bg-[#0055ff]/[0.07] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-0 h-[400px] w-[400px] rounded-full bg-cyan-400/[0.08] blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1352px]">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <header className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/90 px-4 py-1.5 text-xs font-bold italic text-[#0055ff] shadow-2xs mb-4">
              <span
                className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse"
                aria-hidden="true"
              />
              <span>Endorsements</span>
            </div>

            <h2
              id="endorsements-title"
              className="text-2xl sm:text-3xl lg:text-[40px] font-bold italic tracking-tight leading-[1.16] text-slate-950 mb-3"
            >
              Built Together,{" "}
              <span className="bg-gradient-to-r from-[#0055ff] via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Grown Together.
              </span>
            </h2>

            <p className="text-xs sm:text-sm lg:text-base italic text-slate-600 leading-relaxed">
              Partner brand success is our definition of success, we hold on to
              that belief. We have forged long-term associations and not
              projects over the past few years. Here’s what our clients have to
              say about BMDU.
            </p>
          </header>

          <a
            href="/about/testimonials"
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-blue-200/80 bg-gradient-to-r from-blue-50/90 via-white to-cyan-50/90 px-6 py-3 text-xs sm:text-sm font-semibold italic text-slate-800 shadow-sm hover:border-[#0055ff] hover:bg-gradient-to-r hover:from-[#0055ff] hover:to-cyan-500 hover:text-white hover:shadow-lg hover:shadow-[#0055ff]/25 transition-all duration-300"
          >
            <span>View All Testimonials</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Carousel Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
          {/* Counter & Animated Progress Bar */}
          <div className="flex items-center gap-3.5">
            <span className="text-sm font-bold italic text-[#0055ff] tabular-nums">
              0{activeIndex + 1}
            </span>

            <div className="h-1.5 w-32 sm:w-44 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#0055ff] to-cyan-400 transition-transform duration-500 ease-out"
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>

            <span className="text-sm font-semibold italic text-slate-500 tabular-nums">
              0{totalStories}
            </span>
          </div>

          {/* Step Dots + Prev/Next Buttons */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 mr-2">
              {endorsements.map((story, idx) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select ${story.index}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-7 bg-gradient-to-r from-[#0055ff] to-cyan-400"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              aria-label="Show previous endorsements"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-2xs transition-all duration-300 hover:border-[#0055ff] hover:bg-[#0055ff] hover:text-white disabled:opacity-35 disabled:pointer-events-none"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={activeIndex === totalStories - 1}
              aria-label="Show next endorsements"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-2xs transition-all duration-300 hover:border-[#0055ff] hover:bg-[#0055ff] hover:text-white disabled:opacity-35 disabled:pointer-events-none"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile View: All 5 Stories Stacked Vertically */}
        <div className="flex flex-col gap-5 lg:hidden">
          {endorsements.map((item, idx) => (
            <EndorsementCard
              key={item.id}
              item={item}
              idx={idx}
              isVisible={isVisible}
              hasAvatarError={Boolean(failedAvatars[item.id])}
              onAvatarError={() =>
                setFailedAvatars((prev) => ({ ...prev, [item.id]: true }))
              }
            />
          ))}
        </div>

        {/* Laptop/Desktop View: Sequential 3-Column Interactive Showcase */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-7">
          {visibleDesktopCards.map((item, idx) => (
            <EndorsementCard
              key={item.id}
              item={item}
              idx={idx}
              isVisible={isVisible}
              hasAvatarError={Boolean(failedAvatars[item.id])}
              onAvatarError={() =>
                setFailedAvatars((prev) => ({ ...prev, [item.id]: true }))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function EndorsementCard({
  item,
  idx,
  isVisible,
  hasAvatarError,
  onAvatarError,
}) {
  const staggerMs = idx * 160;

  return (
    <div
      style={{
        transitionDelay: isVisible ? `${staggerMs}ms` : "0ms",
      }}
      className={`group relative rounded-[28px] transition-all duration-700 ease-out ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-8 scale-95"
      }`}
    >
      {/* Colorful Rays Aura on Hover */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-1.5 rounded-[32px] bg-gradient-to-tr ${item.rays} opacity-0 blur-xl transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-105`}
      />

      {/* Angled Ray Beam on Hover */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-5 -right-5 h-24 w-24 rotate-12 rounded-full bg-gradient-to-br ${item.rayBeam} opacity-0 blur-lg transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-125`}
      />

      <article
        className={`relative z-10 flex h-full flex-col justify-between overflow-hidden rounded-[28px] border-2 p-6 sm:p-7 backdrop-blur-md transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.02] group-hover:shadow-2xl group-hover:shadow-blue-900/15 ${
          item.featured
            ? "border-blue-300/90 bg-gradient-to-b from-blue-50/80 via-white to-cyan-50/40 shadow-lg shadow-blue-900/8"
            : "border-slate-200/90 bg-white/95 shadow-sm hover:bg-white " +
              item.borderHover
        }`}
      >
        {/* Top Gradient Accent Bar */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r ${item.topBar} transition-transform duration-500 ease-out ${
            item.featured
              ? "scale-x-100"
              : "scale-x-0 group-hover:scale-x-100"
          }`}
        />

        <div>
          {/* Card Top: Story Index & 5-Star Rating */}
          <div className="flex items-center justify-between gap-3 mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/70 bg-blue-50/80 px-3 py-1 text-xs font-bold italic text-[#0055ff]">
              <Sparkles className="h-3 w-3 text-[#0055ff]" aria-hidden="true" />
              <span>{item.index}</span>
            </span>

            <div
              className="flex items-center gap-1 text-amber-400"
              aria-label="5 out of 5 stars"
            >
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-amber-400 text-amber-400 transition-transform duration-300 group-hover:scale-110"
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>

          {/* Quote Content */}
          <div className="relative mb-7">
            <Quote
              className="h-7 w-7 text-[#0055ff]/25 mb-2.5 transition-all duration-300 group-hover:scale-110 group-hover:text-cyan-500/45"
              aria-hidden="true"
            />
            <blockquote className="text-xs sm:text-sm italic text-slate-700 leading-relaxed">
              “{item.quote}”
            </blockquote>
          </div>
        </div>

        {/* Card Footer: Verified Author & Category Tag */}
        <footer className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {!hasAvatarError ? (
              <img
                src={item.avatar}
                alt={item.author}
                onError={onAvatarError}
                className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-[#0055ff]/30 transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0055ff] to-cyan-500 text-xs font-bold italic text-white ring-2 ring-cyan-400/40">
                {item.initials}
              </div>
            )}

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs sm:text-sm font-bold italic text-slate-950 truncate">
                  {item.author}
                </span>
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0 text-[#0055ff]"
                  aria-hidden="true"
                />
              </div>
              <span className="block text-[11px] italic text-slate-500">
                Verified Client
              </span>
            </div>
          </div>

          <span className="rounded-full border border-blue-200/80 bg-blue-50/90 px-3 py-1 text-[11px] font-semibold italic text-[#0055ff] transition-colors duration-300 group-hover:bg-gradient-to-r group-hover:from-[#0055ff] group-hover:to-cyan-500 group-hover:text-white group-hover:border-transparent">
            {item.tag}
          </span>
        </footer>
      </article>
    </div>
  );
}