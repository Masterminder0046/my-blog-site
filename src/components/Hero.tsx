import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, Zap, ShieldCheck, Trophy, Sparkles } from "lucide-react";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates to percentage offsets
      const xPercent = (e.clientX / window.innerWidth - 0.5) * 40;
      const yPercent = (e.clientY / window.innerHeight - 0.5) * 40;
      setMousePosition({ x: xPercent, y: yPercent });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center bg-[#050816] pt-24 overflow-hidden"
    >
      {/* 3D Depth Mouse-follow Gradient Aurora Mesh */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute top-[10%] left-[20%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-tr from-[#7C3AED]/25 via-transparent to-transparent blur-[140px] transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(${mousePosition.x * 0.8}px, ${mousePosition.y * 0.8}px, 0)`,
          }}
        />
        <div
          className="absolute bottom-[10%] right-[10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-[#06B6D4]/15 via-transparent to-transparent blur-[140px] transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(${mousePosition.x * -0.5}px, ${mousePosition.y * -0.5}px, 0)`,
          }}
        />
        <div
          className="absolute top-[40%] right-[30%] w-[35vw] h-[35vw] rounded-full bg-gradient-to-l from-[#FF3D81]/10 via-transparent to-transparent blur-[120px] transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.3}px, 0)`,
          }}
        />

        {/* Noise overlay texture */}
        <div className="absolute inset-0 dot-grid opacity-75" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 w-full grid grid-cols-12 gap-8 lg:gap-12 items-center min-h-[calc(100vh-120px)] py-12">
        {/* Left column: Headings and CTAs */}
        <div className="col-span-12 lg:col-span-7 flex flex-col justify-center">
          {/* Subtle upper tag */}
          <motion.div
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 w-fit mb-6 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            <Sparkles className="h-4 w-4 text-[#06B6D4]" />
            <span className="font-mono text-[10px] font-bold tracking-[0.3em] text-white uppercase">
              Full Stack & Python Django Developer
            </span>
          </motion.div>

          {/* Massive Display Title with Split Text / Gradient feel */}
          <motion.h1
            className="font-sans text-5xl sm:text-6xl xl:text-7.5xl font-black uppercase tracking-tight text-white leading-[1.05] mb-6"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Sheik Mohamed
            <span className="block mt-1 bg-gradient-to-r from-[#7C3AED] via-[#FF3D81] to-[#06B6D4] bg-clip-text text-transparent">
              Full Stack Engineer
            </span>
          </motion.h1>

          {/* Styled cinematic description paragraph */}
          <motion.p
            className="text-base sm:text-lg text-zinc-400 font-medium leading-relaxed max-w-xl mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            I'm a self-driven developer who loves turning complex ideas into real, working web applications. I build everything from high-performance Python Django/Flask databases to elegant, responsive React.js interfaces.
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            className="flex flex-wrap items-center gap-4 mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <button
              onClick={() => handleScrollTo("#contact")}
              className="flex items-center justify-center gap-2 rounded-full bg-white text-[#050816] px-8 py-4.5 font-sans text-xs font-black uppercase tracking-widest hover:bg-[#FF3D81] hover:text-white shadow-[0_10px_25px_rgba(255,255,255,0.08)] hover:scale-[1.03] transition-all duration-300"
            >
              <Zap className="h-4 w-4" />
              Initiate Project
            </button>

            <button
              onClick={() => handleScrollTo("#portfolio")}
              className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm px-8 py-4.5 font-sans text-xs font-black uppercase tracking-widest text-zinc-300 hover:text-white hover:bg-white/10 hover:border-white/30 hover:scale-[1.02] transition-all duration-300"
            >
              Explore Projects
            </button>
          </motion.div>
        </div>

        {/* Right column: Interactive Premium Dashboard Mockup with rotating elements */}
        <div className="col-span-12 lg:col-span-5 relative flex items-center justify-center">
          <motion.div
            className="relative w-full max-w-[420px] aspect-square rounded-3xl bg-white/5 border border-white/10 p-6 shadow-[0_30px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden group"
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Absolute Ambient Glow in container */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#7C3AED]/10 via-[#06B6D4]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

            {/* Top Bar Decoration */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-500/60" />
                <span className="h-2 w-2 rounded-full bg-yellow-500/60" />
                <span className="h-2 w-2 rounded-full bg-green-500/60" />
              </div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">
                SHEIK_MOHAMED_DEV_ENV v4.0
              </span>
            </div>

            {/* Inner Interactive Visual Widgets */}
            <div className="flex flex-col gap-5">
              {/* Widget 1: Real-time Render Stats */}
              <div className="rounded-2xl bg-zinc-950/40 border border-white/5 p-4.5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono tracking-widest text-[#06B6D4]/90 uppercase font-semibold">
                    Synapse Engine Latency
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="h-1 w-1 bg-[#06B6D4] rounded-full animate-ping" />
                    <span className="text-[9px] font-mono text-zinc-400 font-semibold">12 ms</span>
                  </div>
                </div>
                {/* Simulated Waveform SVG */}
                <svg className="w-full h-12 stroke-[#7C3AED]" strokeWidth="1.5" fill="none">
                  <path d="M 0 24 Q 20 8, 40 24 T 80 24 T 120 24 T 160 12 T 200 36 T 240 24 T 280 24 T 320 16 T 360 24 L 380 24" />
                </svg>
              </div>

              {/* Widget 2: Animated Numbers / Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {/* Stat block 1 */}
                <div className="rounded-2xl bg-zinc-950/40 border border-white/5 p-4">
                  <Trophy className="h-5 w-5 text-[#FF3D81] mb-2" />
                  <span className="block text-xl font-bold text-white tracking-tight leading-none mb-1">
                    06+
                  </span>
                  <span className="block text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
                    Apps Built
                  </span>
                </div>
                {/* Stat block 2 */}
                <div className="rounded-2xl bg-zinc-950/40 border border-white/5 p-4">
                  <Sparkles className="h-5 w-5 text-[#06B6D4] mb-2" />
                  <span className="block text-xl font-bold text-white tracking-tight leading-none mb-1">
                    7.9
                  </span>
                  <span className="block text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
                    B.E. CGPA (CSE)
                  </span>
                </div>
              </div>

              {/* Widget 3: Live Threading Indicator */}
              <div className="flex items-center justify-between rounded-xl bg-zinc-950/40 border border-white/5 px-4 py-3">
                <span className="text-[10px] font-mono tracking-wider text-zinc-400 uppercase">
                  ACTIVE BACKEND PIPELINE
                </span>
                <span className="rounded bg-[#06B6D4]/10 px-2 py-0.5 font-mono text-[9px] text-[#06B6D4] font-semibold">
                  STABLE
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Down arrow scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-10" onClick={() => handleScrollTo("#services")}>
        <span className="font-mono text-[9px] font-bold uppercase tracking-[0.3em] text-zinc-500">
          Scroll To Descend
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-zinc-400" />
        </motion.div>
      </div>
    </section>
  );
}
