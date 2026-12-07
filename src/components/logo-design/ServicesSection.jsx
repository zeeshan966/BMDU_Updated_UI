import { useState } from "react";
import {
  PenTool,
  Box,
  Crown,
  Image as ImageIcon,
  Type,
  Layers,
  RotateCcw,
  Brush,
  ChevronDown,
  Phone,
  Mail,
  MessageCircle,
  Star,
  Users,
  Award,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const logoServices = [
  {
    id: "custom",
    title: "Custom Logo Design",
    icon: PenTool,
    tag: "Most Popular",
    description:
      "Every brand is different and requires a logo tailored to its exact identity. Our custom logo design services focus on crafting a unique, strategic, and professional visual mark built from scratch to represent your business values and stand out in your industry.",
  },
  {
    id: "minimal",
    title: "Minimal Logo Design",
    icon: Box,
    description:
      "A minimalist logo design is clean, simple, and timeless—delivering maximum brand recall through refined geometric shapes and negative space. It scales effortlessly across digital screens, packaging, and print without losing clarity.",
  },
  {
    id: "luxury",
    title: "Luxury Logo Design",
    icon: Crown,
    description:
      "Premium brands demand sophisticated visual identities. We craft elegant, high-contrast logo systems for luxury, fashion, hospitality, and lifestyle brands—combining refined typography and strategic positioning to elevate customer perception.",
  },
  {
    id: "icon-symbol",
    title: "Icon & Symbol Design",
    icon: ImageIcon,
    description:
      "A powerful symbol can communicate your brand story in a single glance. We design distinctive, instantly recognizable brand marks and app icons that translate seamlessly across websites, mobile apps, social avatars, and physical merchandise.",
  },
  {
    id: "typography",
    title: "Typography Logo Design",
    icon: Type,
    description:
      "Words become art through custom wordmarks and lettermarks. Using bespoke lettering, balanced kerning, and intentional type treatments, we create authoritative typography logos with unmistakable personality.",
  },
  {
    id: "brand-identity",
    title: "Brand Identity Design",
    icon: Layers,
    description:
      "A great logo is the anchor of a complete visual system. Our full brand identity packages include logo usage rules, primary and secondary font pairings, color palettes, and comprehensive brand guidelines for total consistency.",
  },
  {
    id: "redesign",
    title: "Logo Redesign Services",
    icon: RotateCcw,
    description:
      "As your business evolves, your visual identity should grow with it. We modernize outdated logos while preserving hard-earned brand recognition, giving your company a sharper, contemporary edge.",
  },
  {
    id: "illustration",
    title: "Creative Illustration Logos",
    icon: Brush,
    description:
      "For brands seeking warmth, storytelling, and artistic flair, our custom illustrated logos combine bespoke artwork and character-driven visuals that leave a memorable impression on every audience.",
  },
];

const designTools = [
  "Illustrator",
  "Figma",
  "Photoshop",
  "CorelDRAW",
  "InDesign",
  "Vector SVG",
  "Brand Guide",
  "3D Mockups",
];

const trustStats = [
  {
    icon: Star,
    title: "4.9/5 Rating",
    subtitle: "Clutch & Google Reviews",
  },
  {
    icon: Users,
    title: "500+ Brands",
    subtitle: "Delivered Globally",
  },
  {
    icon: Award,
    title: "Google Partner",
    subtitle: "Certified Since 2022",
  },
];

export default function ServicesSection() {
  const [openId, setOpenId] = useState("custom");

  const toggleService = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      className="relative bg-white text-slate-900 py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-100"
    >
      <div className="mx-auto max-w-[1352px]">
        {/* Mobile: Vertical Stack | Laptop/Desktop: 4-Column Grid (3 Main + 1 Sticky Sidebar) */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          {/* Left 8 Columns: Section Header + Interactive Services Accordion */}
          <div className="w-full lg:col-span-8">
            {/* Header Row */}
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 pb-8 border-b border-slate-200">
              <div className="lg:max-w-lg">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/80 px-4 py-1.5 text-xs font-semibold italic tracking-wide text-[#0055ff] mb-4">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Logo Designing Services</span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold italic tracking-tight leading-[1.2] text-slate-900">
                  Creative Logo Design Solutions for Every Business
                </h2>
              </div>

              <p className="text-sm sm:text-[15px] italic text-slate-600 leading-relaxed lg:max-w-md">
                As a specialized logo design studio, BMDU helps startups,
                growing businesses, and established enterprises craft distinctive
                logos that build lasting brand trust.
              </p>
            </div>

            {/* Interactive Services Accordion List */}
            <div className="mt-6 space-y-3">
              {logoServices.map((service, index) => {
                const Icon = service.icon;
                const isOpen = openId === service.id;

                return (
                  <div
                    key={service.id}
                    className={`rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? "border-blue-200 bg-gradient-to-r from-blue-50/60 via-white to-slate-50/40 shadow-md shadow-blue-900/5"
                        : "border-slate-200/80 bg-white hover:border-slate-300 hover:bg-slate-50/50"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleService(service.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0055ff] rounded-2xl"
                    >
                      <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                        {/* Icon Box */}
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                            isOpen
                              ? "bg-[#0055ff] text-white shadow-md shadow-[#0055ff]/25"
                              : "bg-blue-50 text-[#0055ff]"
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>

                        {/* Title & Index */}
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold italic text-slate-400">
                              0{index + 1}
                            </span>
                            <h3
                              className={`text-base sm:text-lg font-bold italic tracking-tight transition-colors ${
                                isOpen ? "text-[#0055ff]" : "text-slate-900"
                              }`}
                            >
                              {service.title}
                            </h3>
                            {service.tag && (
                              <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-semibold italic text-[#0055ff]">
                                {service.tag}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Expand/Collapse Circle */}
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "border-[#0055ff] bg-[#0055ff] text-white rotate-180"
                            : "border-slate-300 bg-white text-slate-500"
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </button>

                    {/* Expandable Description */}
                    {isOpen && (
                      <div className="px-4 pb-5 pt-0 sm:px-5 sm:pb-6 sm:pl-[76px]">
                        <p className="text-sm sm:text-[15px] italic text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3.5">
                          {service.description}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 4 Columns: Responsive Sticky Sidebar */}
          <aside className="w-full lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            {/* Free Consultation Card */}
            <div className="relative overflow-hidden rounded-2xl bg-[#050505] text-white p-6 shadow-xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[#0055ff]/30 blur-2xl"
              />

              <div className="relative z-10">
                <span className="inline-block text-[11px] font-bold italic uppercase tracking-widest text-cyan-400 mb-2">
                  Free Consultation
                </span>
                <h3 className="text-xl font-bold italic leading-snug mb-2">
                  Got a Logo Project in Mind?
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm italic leading-relaxed mb-5">
                  Talk to our brand designers and get a tailored logo proposal
                  within 24 hours.
                </p>

                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0055ff] to-blue-600 py-3 px-4 text-xs sm:text-sm font-semibold italic text-white shadow-lg shadow-[#0055ff]/30 hover:brightness-110 transition-all mb-3"
                >
                  <span>Get Free Proposal</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <p className="text-[11px] italic text-slate-400 text-center mb-4">
                  100% Confidential. No obligation quote.
                </p>

                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-center">
                  <a
                    href="tel:+917599490885"
                    className="flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-slate-300 hover:bg-white/10 hover:text-white text-xs font-medium italic transition"
                  >
                    <Phone className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    <span>Call</span>
                  </a>
                  <a
                    href="mailto:info@digitalutilization.com"
                    className="flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-slate-300 hover:bg-white/10 hover:text-white text-xs font-medium italic transition"
                  >
                    <Mail className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    <span>Email</span>
                  </a>
                  <a
                    href="#contact"
                    className="flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-slate-300 hover:bg-white/10 hover:text-white text-xs font-medium italic transition"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    <span>Chat</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Design Tools & Deliverables Card (Compact Width + Full Hover Transition) */}
            <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-blue-50/30 to-cyan-50/40 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3.5">
                <h4 className="text-sm font-bold italic text-slate-900 tracking-wide">
                  Design Stack & Deliverables
                </h4>
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#0055ff] to-cyan-400" />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {designTools.map((tool) => (
                  <span
                    key={tool}
                    className="group relative inline-flex items-center justify-center overflow-hidden rounded-lg border border-blue-200/70 bg-white/95 px-2.5 py-1 text-[11px] font-semibold italic tracking-tight text-slate-700 shadow-[0_2px_8px_rgba(0,85,255,0.05)] backdrop-blur-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.03] hover:border-[#0055ff] hover:bg-gradient-to-r hover:from-[#0055ff] hover:via-blue-600 hover:to-cyan-500 hover:text-white hover:shadow-[0_6px_16px_rgba(0,85,255,0.28)]"
                  >
                    <span className="relative z-10">{tool}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Why Choose Us Card */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
              <h4 className="text-sm font-bold italic text-slate-900 tracking-wide mb-4">
                Why Brands Trust Us
              </h4>
              <div className="space-y-4">
                {trustStats.map((stat) => {
                  const StatIcon = stat.icon;
                  return (
                    <div
                      key={stat.title}
                      className="group flex items-center gap-3.5 rounded-xl p-1.5 -mx-1.5 transition-all duration-300 hover:bg-blue-50/50"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0055ff] transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[#0055ff] group-hover:to-cyan-500 group-hover:text-white group-hover:shadow-md group-hover:shadow-blue-500/20">
                        <StatIcon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-sm font-bold italic text-slate-900 transition-colors duration-300 group-hover:text-[#0055ff]">
                          {stat.title}
                        </div>
                        <div className="text-xs italic text-slate-500">
                          {stat.subtitle}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}