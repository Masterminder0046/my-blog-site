import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 2400; // 2.4s cinematic load

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const currentProgress = Math.min(Math.floor((elapsed / duration) * 100), 100);
      setProgress(currentProgress);

      if (elapsed >= duration) {
        clearInterval(timer);
        setIsDone(true);
        setTimeout(() => {
          onComplete();
        }, 600); // Allow fade-out animation to play
      }
    }, 30);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          id="loader-screen"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050816]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(20px)" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Ambient Background Shimmer */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-[40%] -left-[20%] w-[80%] h-[80%] rounded-full bg-gradient-to-br from-[#7C3AED]/20 to-transparent blur-[120px] animate-pulse" />
            <div className="absolute -bottom-[40%] -right-[20%] w-[80%] h-[80%] rounded-full bg-gradient-to-br from-[#06B6D4]/10 to-transparent blur-[120px]" />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Morphing Logo Graphic */}
            <motion.div
              className="relative mb-8 flex h-24 w-24 items-center justify-center"
              initial={{ scale: 0.8, rotate: -45 }}
              animate={{
                scale: [0.8, 1.1, 1],
                rotate: [-45, 135, 360],
                borderRadius: ["30% 70% 70% 30% / 30% 30% 70% 70%", "50%", "30% 70% 70% 30% / 30% 30% 70% 70%"],
              }}
              transition={{
                duration: 2,
                ease: "easeInOut",
                repeat: 0,
              }}
              style={{
                background: "linear-gradient(135deg, #7C3AED, #06B6D4, #FF3D81)",
                boxShadow: "0 0 40px rgba(124, 58, 237, 0.4)",
              }}
            >
              <span className="text-2xl font-black text-white tracking-widest">S</span>
            </motion.div>

            {/* Developer Branding */}
            <motion.h1
              className="text-xs font-bold uppercase tracking-[0.4em] text-white/90 mb-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Sheik Mohamed
            </motion.h1>
            <motion.p
              className="text-[9px] uppercase tracking-[0.3em] text-[#06B6D4]/80 font-medium mb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Full Stack & Django Developer
            </motion.p>

            {/* Custom Circular Percentage Progress */}
            <div className="relative flex items-center justify-center">
              {/* Outer circular indicator */}
              <svg className="h-20 w-20 transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  className="stroke-white/5"
                  strokeWidth="2"
                  fill="transparent"
                />
                <motion.circle
                  cx="40"
                  cy="40"
                  r="34"
                  className="stroke-[#7C3AED]"
                  strokeWidth="2"
                  fill="transparent"
                  strokeDasharray="213.6"
                  animate={{ strokeDashoffset: 213.6 - (213.6 * progress) / 100 }}
                  transition={{ ease: "easeOut" }}
                />
              </svg>

              {/* Text Progress inside circle */}
              <span className="absolute font-mono text-sm font-semibold tracking-wider text-white">
                {progress}%
              </span>
            </div>
          </div>

          {/* Footer loading statement */}
          <motion.div
            className="absolute bottom-12 font-mono text-[10px] text-zinc-500 tracking-widest uppercase flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 0.6 }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4] animate-ping" />
            Initializing Tech Stack...
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
