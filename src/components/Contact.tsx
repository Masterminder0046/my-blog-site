import React, { useState, useRef, DragEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Upload, Paperclip, CheckCircle, ShieldAlert, Sparkles, MapPin, Mail, Phone, Compass } from "lucide-react";
import confetti from "canvas-confetti";

export default function Contact() {
  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [newsletter, setNewsletter] = useState(false);

  // File Attachment State
  const [file, setFile] = useState<File | null>(null);
  const [fileBase64, setFileBase64] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Submit / Status States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [aiAssessment, setAiAssessment] = useState("");
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  // Newsletter Submit State
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Parse File to Base64
  const handleFileChange = (selectedFile: File) => {
    if (selectedFile.size > 10 * 1024 * 1024) {
      setErrorMessage("File exceeds our 10MB transmission limit.");
      return;
    }
    setErrorMessage("");
    setFile(selectedFile);

    const reader = new FileReader();
    reader.readAsDataURL(selectedFile);
    reader.onload = () => {
      setFileBase64(reader.result as string);
    };
  };

  const handleDrag = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  // Form Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setErrorMessage("Please fill in Name, Email, and Message.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    setResponseMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          subject: subject || "Technical Project Inquiry",
          message,
          attachment: fileBase64,
          attachmentName: file?.name,
          newsletter,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setAiAssessment(data.assessment);
        setResponseMessage(data.message);
        setShowSuccessPopup(true);

        // Beautiful cinematic celebrity celebrate confetti trigger!
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#7C3AED", "#06B6D4", "#FF3D81"],
        });

        // Reset Form
        setName("");
        setEmail("");
        setPhone("");
        setCompany("");
        setSubject("");
        setMessage("");
        setFile(null);
        setFileBase64(null);
      } else {
        setErrorMessage(data.error || "A transmission handshake issue occurred. Please retry.");
      }
    } catch (err) {
      console.error("Transmission error:", err);
      setErrorMessage("Handshake transmission failed completely. Verify API connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSuccess(true);
    setNewsletterEmail("");
  };

  return (
    <section id="contact" className="relative py-24 bg-[#050816] overflow-hidden">
      {/* Background spot gradients */}
      <div className="absolute top-[10%] left-0 w-[45vw] h-[45vw] bg-[#7C3AED]/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-0 w-[40vw] h-[40vw] bg-[#06B6D4]/5 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none z-0" />

      <div className="mx-auto max-w-7xl px-6 md:px-8 w-full relative z-10">
        {/* Header */}
        <div className="flex flex-col mb-16 max-w-3xl">
          <span className="font-mono text-[10px] font-black uppercase tracking-[0.3em] text-[#06B6D4] mb-3">
            09. Initiate Connection
          </span>
          <h2 className="font-sans text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6">
            Initiate Your Project
          </h2>
          <p className="text-zinc-400 font-medium leading-relaxed text-sm sm:text-base">
            Submit your project brief below. Our custom server-side Gemini intelligence will immediately generate a Tailored Technical Architecture Brief, returned instantly to your screen.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Form Section */}
          <div className="col-span-12 lg:col-span-7 rounded-3.5xl bg-white/5 border border-white/10 p-6 sm:p-10 backdrop-blur-xl shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#7C3AED]/5 via-transparent to-transparent pointer-events-none" />

            <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-6">
              {errorMessage && (
                <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 flex items-center gap-3 text-xs text-red-200">
                  <ShieldAlert className="h-5 w-5 text-red-400 shrink-0" />
                  {errorMessage}
                </div>
              )}

              {/* Row 1: Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label htmlFor="name" className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold mb-2">
                    Your Full Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Marcus Sterling"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="rounded-xl border border-white/10 bg-zinc-950/40 px-5 py-4 text-sm text-white placeholder-zinc-600 focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                  />
                </div>
                <div className="flex flex-col">
                  <label htmlFor="email" className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="marcus@vespera-group.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-xl border border-white/10 bg-zinc-950/40 px-5 py-4 text-sm text-white placeholder-zinc-600 focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                  />
                </div>
              </div>

              {/* Row 2: Phone & Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label htmlFor="phone" className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold mb-2">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 019-2831"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="rounded-xl border border-white/10 bg-zinc-950/40 px-5 py-4 text-sm text-white placeholder-zinc-600 focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                  />
                </div>
                <div className="flex flex-col">
                  <label htmlFor="company" className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold mb-2">
                    Enterprise / Company
                  </label>
                  <input
                    id="company"
                    type="text"
                    placeholder="Vespera Luxury Group"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="rounded-xl border border-white/10 bg-zinc-950/40 px-5 py-4 text-sm text-white placeholder-zinc-600 focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                  />
                </div>
              </div>

              {/* Row 3: Subject */}
              <div className="flex flex-col">
                <label htmlFor="subject" className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold mb-2">
                  Inquiry Core Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="Full-Stack App Development"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="rounded-xl border border-white/10 bg-zinc-950/40 px-5 py-4 text-sm text-white placeholder-zinc-600 focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                />
              </div>

              {/* Row 4: Message */}
              <div className="flex flex-col">
                <label htmlFor="message" className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold mb-2">
                  The Brief / Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  placeholder="Describe the application or feature you'd like to build together..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="rounded-xl border border-white/10 bg-zinc-950/40 px-5 py-4 text-sm text-white placeholder-zinc-600 focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED] resize-none leading-relaxed"
                />
              </div>

              {/* Row 5: Advanced File Dropzone */}
              <div className="flex flex-col">
                <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold mb-2">
                  Attach Core Assets (Optional, Max 10MB)
                </span>
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-300 ${
                    dragActive
                      ? "border-[#06B6D4] bg-[#06B6D4]/5 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                      : "border-white/10 bg-zinc-950/20 hover:border-white/20 hover:bg-zinc-950/30"
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && handleFileChange(e.target.files[0])}
                  />

                  {file ? (
                    <div className="flex items-center gap-3 text-zinc-200">
                      <Paperclip className="h-5 w-5 text-[#06B6D4]" />
                      <span className="text-xs font-semibold">{file.name}</span>
                      <span className="text-[10px] text-zinc-500">
                        ({(file.size / (1024 * 1024)).toFixed(2)} MB)
                      </span>
                    </div>
                  ) : (
                    <>
                      <Upload className="h-6 w-6 text-zinc-500" />
                      <p className="text-xs text-zinc-400 text-center font-medium">
                        Drag & Drop or <span className="text-[#06B6D4] font-bold">Browse Artifact</span>
                      </p>
                    </>
                  )}
                </div>
              </div>

              {/* Checkbox Newsletter Opt-in */}
              <div className="flex items-center gap-3.5 mt-2">
                <input
                  id="newsletter"
                  type="checkbox"
                  checked={newsletter}
                  onChange={(e) => setNewsletter(e.target.checked)}
                  className="h-4 w-4 rounded border-white/10 bg-zinc-950/40 text-[#7C3AED] focus:ring-[#7C3AED] cursor-pointer"
                />
                <label htmlFor="newsletter" className="text-xs text-zinc-400 select-none cursor-pointer font-medium">
                  Opt-in to our highly curated visual design intelligence circular.
                </label>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2.5 rounded-full bg-white text-[#050816] py-4.5 font-sans text-xs font-black uppercase tracking-widest hover:bg-[#FF3D81] hover:text-white shadow-[0_10px_25px_rgba(255,255,255,0.08)] hover:scale-[1.01] transition-all duration-300 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4.5 w-4.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Transmitting Handshake...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Transmit Brief
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column: Visual Map Coordinates & Address details */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-8">
            {/* Highly Stylized Interactive Map Panel */}
            <div className="rounded-3.5xl bg-white/5 border border-white/10 p-6 backdrop-blur-xl shadow-2xl relative overflow-hidden h-[300px] flex items-center justify-center group">
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px] opacity-60" />

              {/* Custom SVG Stylized Map Layout */}
              <svg className="w-full h-full stroke-white/5" viewBox="0 0 400 200" fill="none">
                {/* stylized continents vectors */}
                <path d="M50 40 Q80 20 120 40 T200 60" strokeDasharray="3,3" />
                <path d="M250 80 Q290 60 330 80 T380 50" strokeDasharray="3,3" />
                <path d="M100 120 Q150 140 180 120 T240 150" strokeDasharray="3,3" />

                {/* Pulse Coordinates points */}
                {/* London Node */}
                <circle cx="160" cy="55" r="3" fill="#06B6D4" />
                <circle cx="160" cy="55" r="8" className="stroke-[#06B6D4] animate-ping" strokeWidth="1" />
                {/* Tokyo Node */}
                <circle cx="320" cy="70" r="3" fill="#FF3D81" />
                <circle cx="320" cy="70" r="8" className="stroke-[#FF3D81] animate-ping" strokeWidth="1" />
                {/* San Francisco Node */}
                <circle cx="80" cy="80" r="3" fill="#7C3AED" />
                <circle cx="80" cy="80" r="8" className="stroke-[#7C3AED] animate-ping" strokeWidth="1" />
              </svg>

              {/* Absolute overlay labels */}
              <div className="absolute bottom-6 left-6 flex flex-col">
                <span className="font-mono text-[8px] uppercase tracking-widest text-[#06B6D4] font-bold">
                  DEVELOPER LOCATION
                </span>
                <span className="font-sans text-xs font-bold text-white uppercase mt-0.5">
                  Tamil Nadu, India • Open to Remote
                </span>
              </div>
            </div>

            {/* Direct Information Card */}
            <div className="rounded-3.5xl bg-white/5 border border-white/10 p-6.5 backdrop-blur-xl shadow-2xl flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-[#06B6D4]/10 border border-[#06B6D4]/20 flex items-center justify-center text-[#06B6D4]">
                  <MapPin className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="block font-mono text-[8px] uppercase tracking-widest text-zinc-500">LOCATION</span>
                  <span className="text-xs font-sans font-bold text-white uppercase">Villupuram, Tamil Nadu, India</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-[#7C3AED]/10 border border-[#7C3AED]/20 flex items-center justify-center text-[#7C3AED]">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="block font-mono text-[8px] uppercase tracking-widest text-zinc-500">ELECTRONIC MAIL</span>
                  <a href="mailto:sheikmohamed0046@gmail.com" className="text-xs font-sans font-bold text-zinc-300 hover:text-white transition-colors">
                    sheikmohamed0046@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-[#FF3D81]/10 border border-[#FF3D81]/20 flex items-center justify-center text-[#FF3D81]">
                  <Phone className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="block font-mono text-[8px] uppercase tracking-widest text-zinc-500">SECURE TELEPHONY</span>
                  <span className="text-xs font-sans font-bold text-white uppercase">+91 7708182774</span>
                </div>
              </div>
            </div>

            {/* Newsletter Subscription block */}
            <div className="rounded-3.5xl bg-white/5 border border-white/10 p-6.5 backdrop-blur-xl shadow-2xl flex flex-col gap-4">
              <div>
                <h4 className="font-sans text-sm font-bold text-white uppercase tracking-wider mb-1">
                  Tech & Engineering Insights
                </h4>
                <p className="text-zinc-400 text-xs font-medium">
                  Weekly full-stack and Python Django updates direct to your inbox.
                </p>
              </div>

              {newsletterSuccess ? (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-emerald-200 flex items-center gap-2 font-medium">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  Successfully subscribed!
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="you@domain.com"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="rounded-xl border border-white/10 bg-zinc-950/40 px-4 py-3 text-xs text-white placeholder-zinc-600 focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED] grow"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] px-4 text-xs font-bold uppercase text-white shadow-lg shrink-0"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* LUXURIOUS SUCCESS DIALOG POPUP / CUSTOM AI BRIEF */}
      <AnimatePresence>
        {showSuccessPopup && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-2xl p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-2xl rounded-3.5xl bg-[#050816]/90 border border-white/12 p-8 md:p-10 shadow-[0_30px_60px_rgba(0,0,0,0.9)] max-h-[85vh] overflow-y-auto"
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ duration: 0.4 }}
            >
              {/* Confetti element */}
              <div className="flex flex-col items-center text-center mb-8">
                <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#06B6D4] p-0.5 shadow-[0_0_25px_rgba(124,58,237,0.4)] mb-4 flex items-center justify-center">
                  <div className="h-full w-full rounded-full bg-[#050816] flex items-center justify-center">
                    <Compass className="h-7 w-7 text-[#06B6D4] animate-spin" style={{ animationDuration: "12s" }} />
                  </div>
                </div>
                <h3 className="font-sans text-2xl font-black uppercase tracking-tight text-white mb-2">
                  Transmission Handshake Secure
                </h3>
                <p className="text-zinc-400 text-xs font-semibold uppercase tracking-widest flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-[#06B6D4]" />
                  Custom Tech Brief Formulated
                </p>
              </div>

              {/* Creative Brief generated result */}
              <div className="rounded-2xl bg-white/5 border border-white/10 p-6 md:p-8 mb-8 relative overflow-hidden leading-relaxed text-zinc-300 text-sm">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#7C3AED] via-[#FF3D81] to-[#06B6D4]" />
                <h4 className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#06B6D4] mb-4">
                  PRELIMINARY TECHNICAL ARCHITECTURE
                </h4>
                <div className="prose prose-invert prose-sm max-w-none text-zinc-300">
                  {/* Since assessment is markdown, we format the paragraphs */}
                  {aiAssessment.split("\n\n").map((para, pIdx) => (
                    <p key={pIdx} className="mb-4 last:mb-0">
                      {para.startsWith("**") && para.endsWith("**") ? (
                        <strong>{para.replace(/\*\*/g, "")}</strong>
                      ) : (
                        para.replace(/\*\*/g, "")
                      )}
                    </p>
                  ))}
                </div>
              </div>

              {/* Close / Action CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setShowSuccessPopup(false)}
                  className="w-full sm:w-auto px-10 py-4 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-black uppercase tracking-widest text-zinc-300 hover:text-white transition-all duration-300"
                >
                  Conclude Review
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
