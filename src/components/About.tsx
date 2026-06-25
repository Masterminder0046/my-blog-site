import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { TIMELINE } from "../data";
import { Trophy, Cpu, Sparkles, Star, Zap, Eye, Code, Award } from "lucide-react";

// Helper function to map string names to Lucide icons
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Trophy: Trophy,
  Cpu: Cpu,
  Sparkles: Sparkles,
};

export default function About() {
  const partners = [
    { name: "python", logo: "PYTHON" },
    { name: "django", logo: "DJANGO" },
    { name: "flask", logo: "FLASK" },
    { name: "react", logo: "REACT.JS" },
    { name: "postgres", logo: "POSTGRESQL" },
    { name: "mysql", logo: "MYSQL" },
    { name: "git", logo: "GIT & GITHUB" },
  ];

  // Self-animating counter stats
  return (
    <section id="about" className="relative py-24 bg-[#050816] overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-[20%] right-0 w-[40vw] h-[40vw] rounded-full bg-[#7C3AED]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-0 w-[30vw] h-[30vw] rounded-full bg-[#06B6D4]/5 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none z-0" />

      <div className="mx-auto max-w-7xl px-6 md:px-8 w-full relative z-10">
        {/* Trusted Companies Infinite Marquee Block */}
        <div className="mb-24">
          <p className="text-center font-mono text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-500 mb-8">
            CORE TECHNOLOGIES & TOOLS ECOSYSTEM
          </p>

          <div className="relative w-full overflow-hidden py-4 mask-marquee">
            {/* Infinite scrolling marquee wrapper */}
            <div className="flex w-max gap-12 animate-marquee hover:[animation-play-state:paused]">
              {/* Double arrays for seamless looping */}
              {[...partners, ...partners].map((partner, idx) => (
                <div
                  key={`${partner.name}-${idx}`}
                  className="flex items-center justify-center rounded-2xl border border-white/5 bg-white/5 px-8 py-4 backdrop-blur-sm hover:border-white/20 transition-all duration-300 group"
                >
                  <span className="font-sans text-xs font-black uppercase tracking-[0.3em] text-zinc-400 group-hover:text-white group-hover:scale-105 transition-all duration-300">
                    {partner.logo}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="flex flex-col mb-16 max-w-3xl">
          <span className="font-mono text-[10px] font-black uppercase tracking-[0.3em] text-[#06B6D4] mb-3">
            01. Professional Overview
          </span>
          <h2 className="font-sans text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6">
            Engineering Scalable Full-Stack Systems
          </h2>
          <p className="text-zinc-400 font-medium leading-relaxed text-sm sm:text-base">
            I'm a dedicated Full Stack Developer who thrives on turning complex technical specifications and user needs into responsive, fast-performing web software. I align stable Python Django/Flask backend architectures with modern React state mechanics and intuitive design systems.
          </p>
        </div>

        {/* Bento Grid Layout (Counters + Timeline) */}
        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Left Column (Stats Cards) */}
          <div className="col-span-12 lg:col-span-5 grid grid-cols-2 gap-4">
            {/* Stat Item 1 */}
            <div className="col-span-2 sm:col-span-1 rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Star className="h-6 w-6 text-[#7C3AED] mb-4" />
              <div className="text-4xl font-black text-white tracking-tight leading-none mb-2">
                1st
              </div>
              <p className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">
                Logo Design Winner
              </p>
            </div>

            {/* Stat Item 2 */}
            <div className="col-span-2 sm:col-span-1 rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF3D81]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Award className="h-6 w-6 text-[#FF3D81] mb-4" />
              <div className="text-4xl font-black text-white tracking-tight leading-none mb-2">
                03+
              </div>
              <p className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">
                Tech Fest Honors
              </p>
            </div>

            {/* Huge Display Bento Card */}
            <div className="col-span-2 rounded-3xl bg-gradient-to-br from-[#7C3AED]/10 via-[#06B6D4]/5 to-transparent border border-white/10 p-8 backdrop-blur-xl group relative overflow-hidden">
              <div className="absolute top-0 right-0 h-32 w-32 bg-radial-glow opacity-30 blur-[40px] group-hover:opacity-60 transition-opacity duration-700" />
              <Zap className="h-8 w-8 text-[#06B6D4] mb-6" />
              <h3 className="font-sans text-xl font-bold uppercase tracking-wider text-white mb-3">
                Clean & Scalable Code
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                I believe code should be as clean and scalable as the user interface it powers. Every system I develop is hand-optimized for rapid response, reliable database integrity, and zero security overhead.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-white">99%</span>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">
                    API Core Speed
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-white">&lt;5ms</span>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">
                    DB Query Time
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Timeline */}
          <div className="col-span-12 lg:col-span-7 rounded-3xl bg-white/5 border border-white/10 p-8 backdrop-blur-xl">
            <h3 className="font-sans text-xl font-black uppercase tracking-wider text-white mb-8 border-b border-white/5 pb-4">
              PROFESSIONAL TIMELINE
            </h3>

            <div className="relative border-l border-white/10 pl-6 ml-3 flex flex-col gap-8">
              {TIMELINE.map((item, index) => {
                const IconComponent = iconMap[item.iconName] || Trophy;
                return (
                  <motion.div
                    key={item.year}
                    className="relative group"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15, duration: 0.6 }}
                  >
                    {/* Glowing timeline node dot */}
                    <div className="absolute -left-[37px] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#050816] border border-white/15 transition-transform duration-300 group-hover:scale-110">
                      <IconComponent className="h-3.5 w-3.5 text-[#06B6D4] group-hover:text-[#FF3D81] transition-colors" />
                    </div>

                    <div className="flex flex-col">
                      <span className="font-mono text-xs font-bold text-[#FF3D81] mb-1">
                        {item.year}
                      </span>
                      <h4 className="text-base font-bold text-white group-hover:text-[#06B6D4] transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest mt-0.5 mb-2">
                        {item.subtitle}
                      </p>
                      <p className="text-sm text-zinc-400 leading-relaxed font-medium">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
