"use client";

import { motion } from "framer-motion";
import { ArrowRight, Flame, Calendar } from "lucide-react";

interface WelcomeStepProps {
  onNext: () => void;
}

const stagger = {
  container: {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  },
  item: {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  },
};

export default function WelcomeStep({ onNext }: WelcomeStepProps) {
  return (
    <motion.div
      variants={stagger.container}
      initial="hidden"
      animate="show"
      className="flex flex-col items-center text-center px-2"
    >
      {/* Fire ornament */}
      <motion.div variants={stagger.item} className="mb-6">
        <div
          className="relative inline-flex items-center justify-center"
          style={{ animation: "float-gentle 4s ease-in-out infinite" }}
        >
          <div
            className="absolute inset-0 rounded-full blur-2xl opacity-40"
            style={{ background: "radial-gradient(circle, #F0C040 0%, #C83050 50%, transparent 70%)" }}
          />
          <svg
            width="96"
            height="120"
            viewBox="0 0 96 120"
            fill="none"
            className="relative z-10"
          >
            <defs>
              <radialGradient id="flame-grad" cx="50%" cy="80%" r="60%">
                <stop offset="0%" stopColor="#FFD966" />
                <stop offset="40%" stopColor="#F0C040" />
                <stop offset="70%" stopColor="#FF6020" />
                <stop offset="100%" stopColor="#C83050" stopOpacity="0.8" />
              </radialGradient>
            </defs>
            {/* Main flame */}
            <path
              d="M48 115 C18 90 8 65 22 38 C28 52 35 56 40 46 C44 28 40 10 48 2 C56 10 68 30 62 50 C70 46 72 36 68 28 C88 52 84 88 48 115Z"
              fill="url(#flame-grad)"
            />
            {/* Inner glow */}
            <path
              d="M48 100 C32 82 28 65 38 48 C41 56 44 58 46 52 C48 42 46 32 48 26 C52 34 58 48 54 58 C60 55 62 48 60 42 C72 58 70 80 48 100Z"
              fill="#FFD966"
              opacity="0.6"
            />
          </svg>
        </div>
      </motion.div>

      {/* Arabic Newroz text */}
      <motion.div variants={stagger.item}>
        <p
          className="text-5xl md:text-6xl mb-1 leading-none"
          dir="rtl"
          style={{
            color: "#F0C040",
            fontFamily: "var(--font-serif)",
            fontWeight: 300,
            letterSpacing: "0.05em",
            textShadow: "0 0 40px rgba(240,192,64,0.4)",
          }}
        >
          نوروز
        </p>
      </motion.div>

      {/* English title */}
      <motion.div variants={stagger.item}>
        <h1
          className="text-5xl md:text-7xl font-light tracking-[0.2em] uppercase mb-1"
          style={{
            color: "#F5EDD8",
            fontFamily: "var(--font-serif)",
            letterSpacing: "0.25em",
          }}
        >
          Newroz
        </h1>
        <p
          className="text-base md:text-lg tracking-[0.35em] uppercase mb-0"
          style={{ color: "rgba(240,192,64,0.7)", fontFamily: "var(--font-sans)", fontWeight: 500 }}
        >
          SWANA&nbsp;&nbsp;·&nbsp;&nbsp;2026
        </p>
      </motion.div>

      {/* Ornament */}
      <motion.div variants={stagger.item} className="w-full max-w-xs my-6">
        <div className="ornament-line">
          <span className="text-xs tracking-widest" style={{ color: "rgba(240,192,64,0.5)" }}>
            ✦
          </span>
        </div>
      </motion.div>

      {/* Date */}
      <motion.div variants={stagger.item}>
        <div className="flex items-center gap-2 justify-center mb-8">
          <Calendar
            size={16}
            style={{ color: "rgba(240,192,64,0.6)" }}
          />
          <p
            className="text-base md:text-lg tracking-wide"
            style={{
              color: "rgba(245,237,216,0.7)",
              fontFamily: "var(--font-sans)",
              fontWeight: 400,
            }}
          >
            Friday, April 27th, 2026
          </p>
        </div>
      </motion.div>

      {/* Description */}
      <motion.div variants={stagger.item} className="mb-10">
        <p
          className="text-base md:text-lg leading-relaxed max-w-sm"
          style={{
            color: "rgba(245,237,216,0.55)",
            fontFamily: "var(--font-sans)",
            fontWeight: 300,
          }}
        >
          Help us celebrate the new year with fire, food, and community. Take a moment to RSVP below.
        </p>
      </motion.div>

      {/* CTA Button */}
      <motion.div variants={stagger.item}>
        <motion.button
          onClick={onNext}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="group flex items-center gap-3 font-semibold py-4 px-8 rounded-full text-base tracking-wide"
          style={{
            background: "linear-gradient(135deg, #F0C040 0%, #FFD966 50%, #F0C040 100%)",
            color: "#06060f",
            fontFamily: "var(--font-sans)",
            boxShadow: "0 0 30px rgba(240,192,64,0.3), 0 4px 20px rgba(0,0,0,0.4)",
          }}
        >
          <Flame size={18} />
          Begin RSVP
          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </motion.button>
      </motion.div>

      {/* Footer note */}
      <motion.div variants={stagger.item} className="mt-6">
        <p
          className="text-sm"
          style={{ color: "rgba(245,237,216,0.3)", fontFamily: "var(--font-sans)" }}
        >
          Takes less than a minute ✦
        </p>
      </motion.div>
    </motion.div>
  );
}
