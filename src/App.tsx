import { useState } from "react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <Loader onComplete={() => setLoading(false)} />
      {!loading && (
        <div className="relative min-h-screen bg-[#050816] text-white overflow-hidden font-sans">
          {/* Global Ambient visual highlights */}
          <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-[#7C3AED]/5 via-transparent to-transparent pointer-events-none z-0" />

          {/* Sticky Navigation bar */}
          <Navbar />

          {/* Core Storyboard Modules */}
          <main className="relative z-10">
            <Hero />
            <Services />
            <Portfolio />
            <About />
            <Testimonials />
            <Contact />
          </main>

          {/* Footnotes & copyright */}
          <Footer />
        </div>
      )}
    </>
  );
}
