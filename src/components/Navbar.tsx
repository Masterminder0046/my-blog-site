import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight, Compass } from "lucide-react";

export default function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Scroll Progress Indicator
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      // Backdrop Blur Activation
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "About", href: "#about" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[#7C3AED] via-[#FF3D81] to-[#06B6D4] transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Main Glass Navigation Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? "py-4 bg-[#050816]/75 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            : "py-6 bg-transparent border-b border-white/0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 flex items-center justify-between">
          {/* Logo with magnetic hover effect */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-2 group"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] p-[1.5px] shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-transform duration-300 group-hover:scale-105">
              <div className="flex h-full w-full items-center justify-center rounded-[6px] bg-[#050816]">
                <Compass className="h-4.5 w-4.5 text-[#06B6D4] group-hover:rotate-45 transition-transform duration-500" />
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
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="relative font-sans text-xs font-semibold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors py-1 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#06B6D4] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Dual CTA & Mobile Menu Trigger */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white text-[#050816] px-6 py-2.5 font-sans text-xs font-black uppercase tracking-wider hover:bg-[#FF3D81] hover:text-white shadow-[0_10px_25px_rgba(255,255,255,0.08)] transition-all duration-300 hover:scale-[1.03]"
            >
              Initiate Project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-400 hover:text-white md:hidden focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Animated Mobile Navigation Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#050816]/98 backdrop-blur-2xl pt-28 px-8 pb-12 md:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {/* Nav List */}
            <div className="flex flex-col gap-6">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="font-sans text-2xl font-bold uppercase tracking-wider text-zinc-300 hover:text-white transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <span className="text-[#06B6D4] mr-3 font-mono text-xs">0{idx + 1}.</span>
                  {item.label}
                </motion.a>
              ))}
            </div>

            {/* Bottom Section */}
            <div className="flex flex-col gap-6 border-t border-white/10 pt-8">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="w-full text-center rounded-full bg-white text-[#050816] py-4 font-sans text-xs font-black uppercase tracking-wider hover:bg-[#FF3D81] hover:text-white transition-all duration-300 shadow-lg"
              >
                Initiate Project
              </a>
              <p className="text-center text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
                Full Stack Engineer Portfolio © 2026
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
