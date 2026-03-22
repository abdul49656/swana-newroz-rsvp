"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";

type FoodType = "appetizer" | "main" | "dessert";

interface FoodTypeStepProps {
  value: FoodType | null;
  onNext: (value: FoodType) => void;
  onBack: () => void;
}

const FOOD_OPTIONS: {
  value: FoodType;
  label: string;
  description: string;
  emoji: string;
  accent: string;
  accentDim: string;
}[] = [
  {
    value: "appetizer",
    label: "Appetizer",
    description: "Small bites & starters",
    emoji: "🥗",
    accent: "#F0C040",
    accentDim: "rgba(240,192,64,0.15)",
  },
  {
    value: "main",
    label: "Main Meal",
    description: "Hearty centerpiece dish",
    emoji: "🍲",
    accent: "#C83050",
    accentDim: "rgba(200,48,80,0.15)",
  },
  {
    value: "dessert",
    label: "Dessert",
    description: "Sweet ending",
    emoji: "🍯",
    accent: "#2EC87A",
    accentDim: "rgba(46,200,122,0.15)",
  },
];

export default function FoodTypeStep({ value, onNext, onBack }: FoodTypeStepProps) {
  const [selected, setSelected] = useState<FoodType | null>(value);

  const isValid = selected !== null;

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
        Question 4
      </p>

      <h2
        className="text-3xl md:text-5xl leading-tight mb-3"
        style={{ fontFamily: "var(--font-serif)", color: "#F5EDD8", fontWeight: 300 }}
      >
        What type of{" "}
        <em className="not-italic" style={{ color: "#F0C040", fontStyle: "italic" }}>
          dish
        </em>{" "}
        are you bringing?
      </h2>
      <p
        className="text-sm mb-8"
        style={{ color: "rgba(245,237,216,0.45)", fontFamily: "var(--font-sans)" }}
      >
        Select the category that best fits your dish.
      </p>

      {/* Food type cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10">
        {FOOD_OPTIONS.map((opt) => {
          const isSelected = selected === opt.value;
          return (
            <motion.button
              key={opt.value}
              onClick={() => setSelected(opt.value)}
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="selection-card flex flex-col items-center gap-3 p-6 rounded-2xl border-2 text-center"
              style={{
                borderColor: isSelected ? opt.accent : "rgba(255,255,255,0.1)",
                background: isSelected ? opt.accentDim : "rgba(255,255,255,0.03)",
                boxShadow: isSelected
                  ? `0 0 24px ${opt.accent}30, inset 0 0 20px ${opt.accent}08`
                  : "none",
              }}
            >
              <span className="text-4xl leading-none">{opt.emoji}</span>
              <div>
                <p
                  className="text-lg font-semibold"
                  style={{
                    color: isSelected ? opt.accent : "#F5EDD8",
                    fontFamily: "var(--font-serif)",
                    transition: "color 0.2s",
                  }}
                >
                  {opt.label}
                </p>
                <p
                  className="text-xs mt-0.5"
                  style={{
                    color: isSelected
                      ? `${opt.accent}90`
                      : "rgba(245,237,216,0.35)",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {opt.description}
                </p>
              </div>
            </motion.button>
          );
        })}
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
          onClick={() => isValid && selected && onNext(selected)}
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
    </motion.div>
  );
}
