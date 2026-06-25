import { ArrowUp, Compass, Github, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#050816] border-t border-white/5 pt-16 pb-12 overflow-hidden">
      {/* Visual glowing spotlight */}
      <div className="absolute -bottom-[20%] left-[30%] w-[50vw] h-[50vw] bg-[#7C3AED]/10 blur-[130px] pointer-events-none animate-pulse" />
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none z-0" />

      <div className="mx-auto max-w-7xl px-6 md:px-8 relative z-10 w-full">
        <div className="grid grid-cols-12 gap-8 md:gap-12 pb-16">
          {/* Column 1: Studio Branding */}
          <div className="col-span-12 md:col-span-5 flex flex-col gap-6">
            <div className="flex items-center gap-2 group">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] p-[1.5px] shadow-[0_0_15px_rgba(124,58,237,0.3)]">
                <div className="flex h-full w-full items-center justify-center rounded-[6px] bg-[#050816]">
                  <Compass className="h-4.5 w-4.5 text-[#06B6D4]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-sm font-black uppercase tracking-[0.25em] text-white">
                  Sheik
                </span>
                <span className="text-[9px] font-medium tracking-[0.4em] text-[#06B6D4]/90 uppercase -mt-0.5">
                  Mohamed
                </span>
              </div>
            </div>

            <p className="text-zinc-400 text-xs leading-relaxed max-w-sm font-medium">
              I engineer high-performance web applications and backend systems. Specializing in Python Django, React.js, and modern databases, I transform complex requirements into seamless, beautiful digital solutions.
            </p>

            {/* Social Icons row */}
            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, href: "https://twitter.com" },
                { icon: Linkedin, href: "https://linkedin.com" },
                { icon: Instagram, href: "https://instagram.com" },
                { icon: Github, href: "https://github.com" },
              ].map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <a
                    key={idx}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl border border-white/5 bg-white/5 text-zinc-400 hover:text-white hover:border-white/20 hover:scale-105 transition-all duration-300"
                    aria-label="Social Link"
                  >
                    <IconComp className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Navigation links */}
          <div className="col-span-12 sm:col-span-6 md:col-span-3 flex flex-col gap-5">
            <h4 className="font-sans text-xs font-black uppercase tracking-widest text-[#FF3D81]">
              DEVELOPER PORTAL
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Home", href: "#home" },
                { label: "Services", href: "#services" },
                { label: "Portfolio", href: "#portfolio" },
                { label: "About", href: "#about" },
                { label: "Pricing", href: "#pricing" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-sans text-xs text-zinc-400 hover:text-[#06B6D4] transition-colors uppercase tracking-widest font-semibold"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Legal / Credentials */}
          <div className="col-span-12 sm:col-span-6 md:col-span-4 flex flex-col gap-5">
            <h4 className="font-sans text-xs font-black uppercase tracking-widest text-[#06B6D4]">
              Honors & Core Focus
            </h4>
            <div className="flex flex-col gap-2 font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
              <p>• 1st Place - Logo Design Tech Fest Winner</p>
              <p>• 3+ Honors in National Tech Symposia</p>
              <p>• B.E. Computer Science & Engineering (7.9 CGPA)</p>
              <p>• Python Django & Full-Stack Core Mastery</p>
            </div>
          </div>
        </div>

        {/* Bottom copyright & Back to top row */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-600">
            SHEIK MOHAMED © 2026. ALL RIGHTS RESERVED.
          </p>

          <button
            onClick={handleScrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 font-sans text-[10px] font-bold uppercase tracking-wider text-zinc-300 hover:text-white hover:border-white/20 transition-all duration-300"
          >
            Ascend to Summit
            <ArrowUp className="h-3.5 w-3.5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
