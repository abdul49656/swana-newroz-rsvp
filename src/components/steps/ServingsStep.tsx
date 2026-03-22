"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, Minus, Plus, Users } from "lucide-react";

interface ServingsStepProps {
  value: number | null;
  onNext: (value: number) => void;
  onBack: () => void;
}

export default function ServingsStep({ value, onNext, onBack }: ServingsStepProps) {
  const [count, setCount] = useState(value ?? 4);

  const decrement = () => setCount((c) => Math.max(1, c - 1));
  const increment = () => setCount((c) => Math.min(50, c + 1));

  const label = count === 1 ? "person" : "people";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
      className="glass-card p-8 md:p-12"
    >
      <p
        className="text-xs tracking-[0.3em] uppercase mb-4"
        style={{ color: "rgba(240,192,64,0.6)", fontFamily: "var(--font-sans)" }}
      >
        Question 5
      </p>

      <h2
        className="text-3xl md:text-5xl leading-tight mb-3"
        style={{ fontFamily: "var(--font-serif)", color: "#F5EDD8", fontWeight: 300 }}
      >
        How many people will your dish{" "}
        <em className="not-italic" style={{ color: "#F0C040", fontStyle: "italic" }}>
          feed?
        </em>
      </h2>
      <p
        className="text-sm mb-10"
        style={{ color: "rgba(245,237,216,0.45)", fontFamily: "var(--font-sans)" }}
      >
        Approximate servings is totally fine.
      </p>

      {/* Counter */}
      <div className="flex flex-col items-center gap-4 mb-10">
        <div className="flex items-center gap-6 md:gap-8">
          {/* Decrement */}
          <motion.button
            onClick={decrement}
            disabled={count <= 1}
            whileHover={count > 1 ? { scale: 1.08 } : {}}
            whileTap={count > 1 ? { scale: 0.92 } : {}}
            className="w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-200"
            style={{
              borderColor: count > 1 ? "rgba(240,192,64,0.5)" : "rgba(255,255,255,0.1)",
              color: count > 1 ? "#F0C040" : "rgba(255,255,255,0.2)",
              background: "transparent",
              cursor: count > 1 ? "pointer" : "not-allowed",
            }}
          >
            <Minus size={20} />
          </motion.button>

          {/* Count display */}
          <div className="flex flex-col items-center min-w-[100px]">
            <motion.span
              key={count}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 25 }}
              className="text-7xl md:text-8xl leading-none font-light"
              style={{
                fontFamily: "var(--font-serif)",
                color: "#F0C040",
                textShadow: "0 0 30px rgba(240,192,64,0.4)",
              }}
            >
              {count}
            </motion.span>
            <span
              className="text-sm mt-1 tracking-wide"
              style={{
                color: "rgba(240,192,64,0.55)",
                fontFamily: "var(--font-sans)",
              }}
            >
              {label}
            </span>
          </div>

          {/* Increment */}
          <motion.button
            onClick={increment}
            disabled={count >= 50}
            whileHover={count < 50 ? { scale: 1.08 } : {}}
            whileTap={count < 50 ? { scale: 0.92 } : {}}
            className="w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-200"
            style={{
              borderColor: count < 50 ? "rgba(240,192,64,0.5)" : "rgba(255,255,255,0.1)",
              color: count < 50 ? "#F0C040" : "rgba(255,255,255,0.2)",
              background: "transparent",
              cursor: count < 50 ? "pointer" : "not-allowed",
            }}
          >
            <Plus size={20} />
          </motion.button>
        </div>

        {/* Visual scale */}
        <div className="flex items-center gap-1 mt-2">
          {Array.from({ length: Math.min(count, 20) }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.03, type: "spring", stiffness: 400, damping: 20 }}
            >
              <Users
                size={10}
                style={{
                  color: i < 5 ? "#F0C040" : i < 10 ? "#FFD966" : "#C83050",
                  opacity: 0.7,
                }}
              />
            </motion.div>
          ))}
          {count > 20 && (
            <span
              className="text-xs ml-1"
              style={{ color: "rgba(240,192,64,0.6)", fontFamily: "var(--font-sans)" }}
            >
              +{count - 20} more
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-sm transition-colors duration-200 hover:opacity-80"
          style={{ color: "rgba(245,237,216,0.4)", fontFamily: "var(--font-sans)" }}
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <motion.button
          onClick={() => onNext(count)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="group flex items-center gap-2 font-semibold py-3.5 px-7 rounded-full text-sm tracking-wide"
          style={{
            background: "linear-gradient(135deg, #F0C040 0%, #FFD966 100%)",
            color: "#06060f",
            fontFamily: "var(--font-sans)",
            boxShadow: "0 0 20px rgba(240,192,64,0.25)",
          }}
        >
          Submit RSVP
          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </motion.button>
      </div>
    </motion.div>
  );
}
