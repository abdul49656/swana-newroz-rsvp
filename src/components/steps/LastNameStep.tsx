"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface LastNameStepProps {
  value: string;
  firstName: string;
  onNext: (value: string) => void;
  onBack: () => void;
}

export default function LastNameStep({
  value,
  firstName,
  onNext,
  onBack,
}: LastNameStepProps) {
  const [name, setName] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 400);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length >= 1) onNext(name.trim());
  };

  const isValid = name.trim().length >= 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
      className="glass-card p-8 md:p-12"
    >
      <form onSubmit={handleSubmit}>
        <p
          className="text-xs tracking-[0.3em] uppercase mb-4"
          style={{ color: "rgba(240,192,64,0.6)", fontFamily: "var(--font-sans)" }}
        >
          Question 2
        </p>

        <h2
          className="text-4xl md:text-5xl leading-tight mb-10"
          style={{ fontFamily: "var(--font-serif)", color: "#F5EDD8", fontWeight: 300 }}
        >
          Nice to meet you,{" "}
          <span style={{ color: "#F0C040" }}>{firstName}</span>
          {". "}
          What's your{" "}
          <em className="not-italic" style={{ color: "#F0C040", fontStyle: "italic" }}>
            last name?
          </em>
        </h2>

        <div className="input-underline mb-10">
          <input
            ref={inputRef}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Last name..."
            autoComplete="family-name"
            className="w-full bg-transparent outline-none pb-4 text-3xl md:text-4xl"
            style={{
              fontFamily: "var(--font-serif)",
              color: "#F5EDD8",
              borderBottom: "1px solid rgba(255,255,255,0.12)",
              caretColor: "#F0C040",
            }}
          />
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
            type="submit"
            disabled={!isValid}
            whileHover={isValid ? { scale: 1.04 } : {}}
            whileTap={isValid ? { scale: 0.97 } : {}}
            className="group flex items-center gap-2 font-semibold py-3.5 px-7 rounded-full text-sm tracking-wide transition-all duration-300"
            style={{
              background: isValid
                ? "linear-gradient(135deg, #F0C040 0%, #FFD966 100%)"
                : "rgba(255,255,255,0.08)",
              color: isValid ? "#06060f" : "rgba(245,237,216,0.3)",
              fontFamily: "var(--font-sans)",
              cursor: isValid ? "pointer" : "not-allowed",
              boxShadow: isValid ? "0 0 20px rgba(240,192,64,0.25)" : "none",
            }}
          >
            Continue
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
}
