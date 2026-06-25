import { useState } from "react";
import { motion } from "motion/react";
import { SERVICES, FEATURES } from "../data";
import * as LucideIcons from "lucide-react";

// Dynamically fetch Lucide icons for services/bento grid
const getIcon = (name: string, className?: string) => {
  const IconComponent = (LucideIcons as any)[name];
  if (IconComponent) {
    return <IconComponent className={className} />;
  }
  return <LucideIcons.Compass className={className} />;
};

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const processSteps = [
    {
      num: "01",
      title: "Atmosphere Concepting",
      desc: "Choreographing custom style presets, visual moods, and typography directions before a single line of layout code is drawn.",
    },
    {
      num: "02",
      title: "Dynamic Prototype Handshake",
      desc: "Delivering highly interactive 3D WebGL motion blueprints to refine pacing and cursor interaction physics early.",
    },
    {
      num: "03",
      title: "Production Crafting",
      desc: "Translating verified motion models into performance-optimized, high-fidelity production React systems.",
    },
    {
      num: "04",
      title: "Stellar Optimization",
      desc: "Compressing digital assets, tuning repaint loops, and configuring cloud firewalls for an elite 100 Lighthouse score.",
    },
  ];

  return (
    <section id="services" className="relative py-24 bg-[#050816] overflow-hidden">
      {/* Background radial spotlights */}
      <div className="absolute top-[30%] left-[10%] w-[45vw] h-[45vw] rounded-full bg-[#06B6D4]/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[40vw] h-[40vw] rounded-full bg-[#FF3D81]/5 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none z-0" />

      <div className="mx-auto max-w-7xl px-6 md:px-8 w-full">
        {/* SECTION HEADER: Services */}
        <div className="flex flex-col mb-16 max-w-3xl">
          <span className="font-mono text-[10px] font-black uppercase tracking-[0.3em] text-[#FF3D81] mb-3">
            02. Core Capabilities
          </span>
          <h2 className="font-sans text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6">
            Aesthetic Digital Engineering
          </h2>
          <p className="text-zinc-400 font-medium leading-relaxed text-sm sm:text-base">
            We formulate premium digital interactive assets using a combination of next-generation styling guidelines, fluid 3D visual effects, and lightning-fast full-stack backends.
          </p>
        </div>

        {/* SERVICES CARDS GRID */}
        <div className="grid grid-cols-12 gap-6 lg:gap-8 mb-28">
          {SERVICES.map((service, idx) => (
            <div
              key={service.id}
              className="col-span-12 md:col-span-6 rounded-3xl bg-white/5 border border-white/10 p-8 backdrop-blur-xl group relative overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_20px_40px_rgba(124,58,237,0.15)]"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Dynamic Gradient glow overlay inside cards */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none`}
              />

              {/* Upper Section */}
              <div className="flex items-start justify-between mb-8">
                <div className={`rounded-2xl bg-gradient-to-br ${service.gradient} p-3.5 text-white shadow-[0_5px_15px_rgba(0,0,0,0.5)]`}>
                  {getIcon(service.iconName, "h-6 w-6")}
                </div>
                <span className="font-mono text-[10px] font-bold text-zinc-500 tracking-widest uppercase">
                  CAPABILITY 0{idx + 1}
                </span>
              </div>

              {/* Text content */}
              <h3 className="font-sans text-xl font-bold uppercase tracking-wider text-white mb-3 group-hover:text-[#06B6D4] transition-colors">
                {service.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-8 font-medium">
                {service.description}
              </p>

              {/* Key Features Bullet List */}
              <div className="border-t border-white/5 pt-6">
                <p className="text-[10px] font-mono tracking-widest text-[#FF3D81] uppercase font-bold mb-4">
                  Key Deliverables
                </p>
                <ul className="flex flex-col gap-2.5">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-xs text-zinc-300 font-medium">
                      <span className="h-1 w-1 bg-[#06B6D4] rounded-full" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* SECTION HEADER: Process */}
        <div className="flex flex-col mb-16 max-w-3xl">
          <span className="font-mono text-[10px] font-black uppercase tracking-[0.3em] text-[#06B6D4] mb-3">
            03. Choreographed Process
          </span>
          <h2 className="font-sans text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6">
            How We Forged Magic
          </h2>
          <p className="text-zinc-400 font-medium leading-relaxed text-sm sm:text-base">
            No endless corporate pipelines. We align directly on fluid prototypes, aesthetic mood coordinates, and lightning-fast production handshakes.
          </p>
        </div>

        {/* PROCESS STEP TIMELINE */}
        <div className="grid grid-cols-12 gap-6 lg:gap-8 mb-28 border-l sm:border-l-0 sm:border-t border-white/10 pl-6 sm:pl-0 pt-0 sm:pt-12 relative">
          {processSteps.map((step) => (
            <div key={step.num} className="col-span-12 sm:col-span-6 lg:col-span-3 flex flex-col relative group">
              {/* Outer circle layout */}
              <div className="absolute -left-[41px] sm:-left-0 sm:-top-[69px] flex h-8 w-8 items-center justify-center rounded-full bg-[#050816] border-2 border-[#06B6D4] text-[#06B6D4] text-xs font-mono font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-300 group-hover:bg-[#06B6D4] group-hover:text-black">
                {step.num}
              </div>

              <h4 className="font-sans text-base font-black uppercase tracking-wider text-white mb-2.5 mt-2 sm:mt-0">
                {step.title}
              </h4>
              <p className="text-zinc-400 text-xs leading-relaxed font-medium">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* SECTION HEADER: Features */}
        <div className="flex flex-col mb-16 max-w-3xl">
          <span className="font-mono text-[10px] font-black uppercase tracking-[0.3em] text-[#FF3D81] mb-3">
            04. Premium Bento Grid
          </span>
          <h2 className="font-sans text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6">
            Bespoke Architecture
          </h2>
        </div>

        {/* PREMIUM BENTO GRID */}
        <div className="grid grid-cols-12 gap-6 lg:gap-8">
          {FEATURES.map((feat) => (
            <div
              key={feat.id}
              className="col-span-12 sm:col-span-6 lg:col-span-3 rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-xl relative overflow-hidden group hover:border-white/20 transition-all duration-300"
            >
              {/* Mesh background glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feat.bgGradient} opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10 flex flex-col h-full justify-between min-h-[220px]">
                {/* Upper row */}
                <div className="flex items-start justify-between mb-6">
                  <div className="rounded-xl bg-zinc-950/50 border border-white/5 p-3 text-zinc-300 group-hover:text-[#06B6D4] transition-colors">
                    {getIcon(feat.iconName, "h-5 w-5")}
                  </div>
                  {feat.badge && (
                    <span className="rounded-full bg-[#06B6D4]/10 border border-[#06B6D4]/20 px-3 py-1 font-mono text-[8px] font-bold text-[#06B6D4] uppercase tracking-wider">
                      {feat.badge}
                    </span>
                  )}
                  {feat.metric && (
                    <span className="rounded-full bg-[#FF3D81]/10 border border-[#FF3D81]/20 px-3 py-1 font-mono text-[8px] font-bold text-[#FF3D81] uppercase tracking-wider">
                      {feat.metric}
                    </span>
                  )}
                </div>

                {/* Lower row content */}
                <div>
                  <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-white mb-2 group-hover:text-[#06B6D4] transition-colors">
                    {feat.title}
                  </h4>
                  <p className="text-zinc-400 text-xs leading-relaxed font-medium">
                    {feat.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
