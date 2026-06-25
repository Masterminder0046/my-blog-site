import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS, PRICING_PLANS, FAQS } from "../data";
import { ChevronLeft, ChevronRight, Star, Check, Plus, Minus } from "lucide-react";

export default function Testimonials() {
  // Testimonial States
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  // Pricing Toggle State
  const [isYearly, setIsYearly] = useState(false);

  // FAQ Accordion states
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  // Auto-slide testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setActiveTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <section id="pricing" className="relative py-24 bg-[#050816] overflow-hidden">
      {/* Background radial overlays */}
      <div className="absolute top-[10%] right-0 w-[45vw] h-[45vw] bg-[#06B6D4]/5 blur-[130px] pointer-events-none" />
      <div className="absolute top-[40%] left-0 w-[40vw] h-[40vw] bg-[#7C3AED]/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[5%] right-[5%] w-[35vw] h-[35vw] bg-[#FF3D81]/5 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none z-0" />

      <div className="mx-auto max-w-7xl px-6 md:px-8 w-full relative z-10">
        {/* ======================================= */}
        {/* 1. TESTIMONIALS SLIDER SECTION */}
        {/* ======================================= */}
        <div className="mb-32">
          {/* Header */}
          <div className="flex flex-col mb-16 max-w-3xl">
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.3em] text-[#7C3AED] mb-3">
              06. Client Endorsements
            </span>
            <h2 className="font-sans text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6">
              Dynasty Feedback
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto rounded-3xl bg-white/5 border border-white/10 p-8 md:p-12 backdrop-blur-xl shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/10 via-transparent to-transparent opacity-60 pointer-events-none" />

            {/* Testimonial Quote animations */}
            <AnimatePresence mode="wait">
              {TESTIMONIALS.map((test, idx) => {
                if (idx !== activeTestimonialIdx) return null;
                return (
                  <motion.div
                    key={test.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col"
                  >
                    {/* Stars */}
                    <div className="flex gap-1.5 mb-6">
                      {Array.from({ length: test.rating }).map((_, sIdx) => (
                        <Star key={sIdx} className="h-4.5 w-4.5 fill-[#06B6D4] text-[#06B6D4]" />
                      ))}
                    </div>

                    {/* Paragraph */}
                    <p className="text-white text-base md:text-xl font-medium leading-relaxed mb-8 italic">
                      "{test.text}"
                    </p>

                    {/* Client Profile details */}
                    <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                      <img
                        src={test.avatar}
                        alt={test.name}
                        className="h-12 w-12 rounded-full object-cover border-2 border-[#06B6D4]"
                        loading="lazy"
                      />
                      <div className="flex flex-col">
                        <span className="font-sans text-sm font-bold text-white uppercase">{test.name}</span>
                        <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest mt-0.5">
                          {test.role} at <span className="text-[#06B6D4]">{test.company}</span>
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Arrow Controls on the lower-right */}
            <div className="absolute bottom-8 right-8 flex gap-3 z-10">
              <button
                onClick={prevTestimonial}
                className="p-3.5 rounded-full border border-white/10 bg-zinc-950/40 text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-300"
                aria-label="Previous Endorsement"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-3.5 rounded-full border border-white/10 bg-zinc-950/40 text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-300"
                aria-label="Next Endorsement"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </div>

        {/* ======================================= */}
        {/* 2. PRICING PLANS SECTION */}
        {/* ======================================= */}
        <div className="mb-32">
          {/* Header & Toggle */}
          <div className="flex flex-col items-center mb-16 text-center">
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.3em] text-[#06B6D4] mb-3">
              07. Project Retainers
            </span>
            <h2 className="font-sans text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-8">
              Dynasty Presets
            </h2>

            {/* Premium toggle container */}
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 p-1.5 shadow-[0_0_15px_rgba(255,255,255,0.02)]">
              <button
                onClick={() => setIsYearly(false)}
                className={`rounded-full px-5 py-2.5 font-sans text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                  !isYearly ? "bg-white text-[#050816] shadow-md" : "text-zinc-400 hover:text-white"
                }`}
              >
                Monthly Presets
              </button>
              <button
                onClick={() => setIsYearly(true)}
                className={`rounded-full px-5 py-2.5 font-sans text-[10px] font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                  isYearly ? "bg-white text-[#050816] shadow-md" : "text-zinc-400 hover:text-white"
                }`}
              >
                Yearly Retainers
                <span className="rounded bg-[#FF3D81] px-2 py-0.5 font-mono text-[8px] text-white font-bold leading-none">
                  -15%
                </span>
              </button>
            </div>
          </div>

          {/* Pricing cards grid */}
          <div className="grid grid-cols-12 gap-8 items-stretch">
            {PRICING_PLANS.map((plan) => {
              const currentPrice = isYearly ? plan.priceYearly : plan.priceMonthly;
              return (
                <div
                  key={plan.id}
                  className={`col-span-12 lg:col-span-4 rounded-3.5xl border p-8 flex flex-col justify-between backdrop-blur-xl relative overflow-hidden transition-all duration-500 hover:-translate-y-1.5 ${
                    plan.isPopular
                      ? "border-[#7C3AED] bg-gradient-to-b from-[#7C3AED]/12 to-zinc-950/90 shadow-[0_20px_40px_rgba(124,58,237,0.25)]"
                      : "border-white/10 bg-white/5 shadow-2xl hover:border-white/20"
                  }`}
                >
                  {/* Glowing popular badge or visual accent */}
                  {plan.isPopular && (
                    <div className="absolute top-6 right-6">
                      <span className="rounded-full bg-[#FF3D81] px-4 py-1.5 font-sans text-[8px] font-black uppercase tracking-widest text-white shadow-[0_0_15px_rgba(255,61,129,0.5)] animate-pulse">
                        MOST POPULAR
                      </span>
                    </div>
                  )}

                  {/* Header text */}
                  <div>
                    <h3 className="font-sans text-xl font-bold uppercase tracking-wider text-white mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-zinc-400 text-xs leading-relaxed font-medium mb-6">
                      {plan.description}
                    </p>

                    {/* Pricing value */}
                    <div className="flex items-baseline gap-2 mb-8 border-b border-white/5 pb-6">
                      <span className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-none">
                        ${currentPrice.toLocaleString()}
                      </span>
                      <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
                        / month
                      </span>
                    </div>

                    {/* Features checklist */}
                    <p className="text-[9px] font-mono tracking-widest text-[#06B6D4] uppercase font-bold mb-4">
                      INCLUDED DELIVERABLES
                    </p>
                    <ul className="flex flex-col gap-3">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3 text-xs text-zinc-300 font-medium">
                          <Check className="h-4 w-4 text-[#06B6D4] shrink-0 mt-0.5" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pricing Action CTA */}
                  <div className="mt-10">
                    <a
                      href="#contact"
                      className={`w-full block text-center rounded-full py-4 font-sans text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                        plan.isPopular
                          ? "bg-white text-[#050816] shadow-[0_10px_25px_rgba(255,255,255,0.08)] hover:bg-[#FF3D81] hover:text-white hover:scale-[1.02]"
                          : "border border-white/15 bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10 hover:border-white/30 hover:scale-[1.02]"
                      }`}
                    >
                      Establish Retainer
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ======================================= */}
        {/* 3. FAQS SECTION ACCORDION */}
        {/* ======================================= */}
        <div>
          {/* Header */}
          <div className="flex flex-col mb-16 max-w-3xl">
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.3em] text-[#FF3D81] mb-3">
              08. Frequently Examined Queries
            </span>
            <h2 className="font-sans text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6">
              Studio Intelligence
            </h2>
          </div>

          <div className="max-w-4xl mx-auto flex flex-col gap-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden transition-colors hover:border-white/20"
                >
                  {/* Trigger row */}
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left px-6 py-5.5 flex items-center justify-between gap-4 focus:outline-none z-10 relative"
                  >
                    <span className="font-sans text-base font-bold text-white group-hover:text-[#06B6D4] transition-colors leading-snug">
                      {faq.question}
                    </span>
                    <div className="p-2 rounded-full border border-white/10 bg-zinc-950/50 text-zinc-400">
                      {isOpen ? <Minus className="h-4 w-4 text-[#FF3D81]" /> : <Plus className="h-4 w-4 text-[#06B6D4]" />}
                    </div>
                  </button>

                  {/* Body expanding details */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6.5 text-zinc-400 text-sm leading-relaxed font-medium border-t border-white/5 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
