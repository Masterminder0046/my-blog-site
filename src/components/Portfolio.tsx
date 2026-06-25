import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { ArrowUpRight, X, Maximize2, Monitor, Eye } from "lucide-react";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);

  const categories = ["All", "WebGL / Experience", "Identity / Motion", "Interactive Design"];

  const filteredProjects = activeCategory === "All"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category.includes(activeCategory) || activeCategory === p.category);

  return (
    <section id="portfolio" className="relative py-24 bg-[#050816] overflow-hidden">
      {/* Visual background spotlights */}
      <div className="absolute top-[20%] right-[10%] w-[45vw] h-[45vw] rounded-full bg-[#7C3AED]/5 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[30%] left-[5%] w-[40vw] h-[40vw] rounded-full bg-[#06B6D4]/10 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none z-0" />

      <div className="mx-auto max-w-7xl px-6 md:px-8 w-full relative z-10">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div className="flex flex-col max-w-xl">
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.3em] text-[#06B6D4] mb-3">
              05. Selected Masterpieces
            </span>
            <h2 className="font-sans text-4xl sm:text-5xl font-black uppercase tracking-tight text-white">
              The Gallery of Dynasties
            </h2>
          </div>

          {/* Dynamic Filter Controls */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-5 py-2.5 font-sans text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-white text-[#050816] shadow-[0_4px_15px_rgba(255,255,255,0.1)]"
                    : "border border-white/10 bg-white/5 text-zinc-400 hover:text-white hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* BENTO GRID PORTFOLIO MASONRY LAYOUT */}
        <div className="grid grid-cols-12 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`${project.bentoClass || "col-span-12"} rounded-3xl overflow-hidden border border-white/10 relative group bg-[#050816] shadow-2xl`}
              >
                {/* Background high-res imagery */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out scale-100 group-hover:scale-105 group-hover:filter group-hover:brightness-95"
                    loading="lazy"
                  />
                  {/* Backdrop vignette shadow gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                </div>

                {/* Lightbox / Preview Action buttons */}
                <div className="absolute top-6 right-6 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={() => setLightboxProject(project)}
                    className="p-3.5 rounded-full bg-[#050816]/75 backdrop-blur-md border border-white/10 text-white hover:bg-[#050816] hover:scale-110 transition-all duration-300 shadow-xl"
                    title="Examine Artifact"
                  >
                    <Eye className="h-4 w-4 text-[#06B6D4]" />
                  </button>
                </div>

                {/* Content Overlay details */}
                <div className="absolute bottom-0 left-0 right-0 p-8 z-10 flex flex-col justify-end h-1/2">
                  <span className="font-mono text-[9px] font-bold text-[#06B6D4] uppercase tracking-widest mb-1.5">
                    {project.category}
                  </span>
                  <h3 className="font-sans text-2xl font-black uppercase tracking-tight text-white mb-2 leading-tight group-hover:text-[#FF3D81] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-xs font-medium leading-relaxed max-w-md mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Footer details row */}
                  <div className="flex items-center justify-between border-t border-white/10 pt-4 opacity-75 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex gap-4.5">
                      <div className="flex flex-col">
                        <span className="text-[8px] font-mono uppercase tracking-widest text-zinc-500">ROLE</span>
                        <span className="text-[10px] font-sans font-bold text-white uppercase">{project.role}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[8px] font-mono uppercase tracking-widest text-zinc-500">YEAR</span>
                        <span className="text-[10px] font-sans font-bold text-white uppercase">{project.year}</span>
                      </div>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-sm text-white group-hover:bg-[#FF3D81] group-hover:border-transparent group-hover:scale-105 transition-all duration-300">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* LUXURIOUS GLASS LIGHTBOX / MODAL ARTIFACT */}
      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-2xl p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-5xl rounded-3xl bg-[#050816]/90 border border-white/12 p-6 md:p-8 overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ duration: 0.4 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full border border-white/10 bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors z-20"
                aria-label="Close Lightbox"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-12 gap-8 mt-4">
                {/* Visual Section */}
                <div className="col-span-12 lg:col-span-7 rounded-2xl overflow-hidden aspect-video border border-white/5 bg-zinc-950">
                  <img
                    src={lightboxProject.image}
                    alt={lightboxProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Meta details column */}
                <div className="col-span-12 lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[10px] font-bold text-[#FF3D81] uppercase tracking-widest mb-2 block">
                      {lightboxProject.category}
                    </span>
                    <h3 className="font-sans text-3xl font-black uppercase tracking-tight text-white mb-4">
                      {lightboxProject.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed font-medium mb-6 border-b border-white/5 pb-6">
                      {lightboxProject.description}
                    </p>

                    {/* Metadata Grid */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="block font-mono text-[9px] uppercase tracking-widest text-zinc-500">STUDIO ROLE</span>
                        <span className="text-sm font-sans font-bold text-white uppercase">{lightboxProject.role}</span>
                      </div>
                      <div>
                        <span className="block font-mono text-[9px] uppercase tracking-widest text-zinc-500">LAUNCH TIMELINE</span>
                        <span className="text-sm font-sans font-bold text-white uppercase">{lightboxProject.year}</span>
                      </div>
                    </div>
                  </div>

                  {/* Project Call to Action */}
                  <div className="mt-8 pt-6 border-t border-white/5 flex gap-4">
                    <button
                      onClick={() => setLightboxProject(null)}
                      className="w-full text-center rounded-full bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] py-4.5 font-sans text-xs font-black uppercase tracking-widest text-white shadow-[0_4px_15px_rgba(124,58,237,0.4)] hover:shadow-[0_4px_20px_rgba(6,182,212,0.5)] transition-all duration-300"
                    >
                      Examine Live Website
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
