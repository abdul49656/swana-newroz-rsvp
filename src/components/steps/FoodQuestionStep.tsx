"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, UtensilsCrossed, Smile } from "lucide-react";

interface FoodQuestionStepProps {
  value: boolean | null;
  firstName: string;
  lastName: string;
  onNext: (value: boolean) => void;
  onBack: () => void;
}

export default function FoodQuestionStep({
  value,
  firstName,
  lastName,
  onNext,
  onBack,
}: FoodQuestionStepProps) {
  const [selected, setSelected] = useState<boolean | null>(value);

  const handleSelect = (v: boolean) => {
    setSelected(v);
    setTimeout(() => onNext(v), 280);
  };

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
        Question 3
      </p>

      <h2
        className="text-3xl md:text-4xl leading-tight mb-2"
        style={{ fontFamily: "var(--font-serif)", color: "#F5EDD8", fontWeight: 300 }}
      >
        <span style={{ color: "#F0C040" }}>
          {firstName} {lastName}
        </span>
        ,
      </h2>
      <h2
        className="text-3xl md:text-4xl leading-tight mb-10"
        style={{ fontFamily: "var(--font-serif)", color: "#F5EDD8", fontWeight: 300 }}
      >
        will you be bringing{" "}
        <em className="not-italic" style={{ color: "#F0C040", fontStyle: "italic" }}>
          food?
        </em>
      </h2>

      {/* YES / NO cards */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        {/* YES */}
        <motion.button
          onClick={() => handleSelect(true)}
          whileHover={{ scale: 1.04, y: -3 }}
          whileTap={{ scale: 0.97 }}
          className="selection-card flex flex-col items-center justify-center gap-3 p-7 rounded-2xl border-2 text-center"
          style={{
            borderColor:
              selected === true ? "#2EC87A" : "rgba(46,200,122,0.25)",
            background:
              selected === true
                ? "rgba(46,200,122,0.12)"
                : "rgba(46,200,122,0.05)",
            boxShadow:
              selected === true
                ? "0 0 24px rgba(46,200,122,0.2), inset 0 0 20px rgba(46,200,122,0.05)"
                : "none",
          }}
        >
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ background: "rgba(46,200,122,0.15)" }}
          >
            <UtensilsCrossed size={22} style={{ color: "#2EC87A" }} />
          </div>
          <div>
            <p
              className="text-xl font-semibold"
              style={{ color: "#2EC87A", fontFamily: "var(--font-serif)" }}
            >
              Yes!
            </p>
            <p
              className="text-xs mt-1"
              style={{ color: "rgba(46,200,122,0.6)", fontFamily: "var(--font-sans)" }}
            >
              I&apos;m bringing a dish
            </p>
          </div>
        </motion.button>

        {/* NO */}
        <motion.button
          onClick={() => handleSelect(false)}
          whileHover={{ scale: 1.04, y: -3 }}
          whileTap={{ scale: 0.97 }}
          className="selection-card flex flex-col items-center justify-center gap-3 p-7 rounded-2xl border-2 text-center"
          style={{
            borderColor:
              selected === false ? "rgba(245,237,216,0.5)" : "rgba(255,255,255,0.1)",
            background:
              selected === false
                ? "rgba(255,255,255,0.07)"
                : "rgba(255,255,255,0.03)",
            boxShadow:
              selected === false
                ? "0 0 20px rgba(245,237,216,0.08)"
                : "none",
          }}
        >
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.07)" }}
          >
            <Smile size={22} style={{ color: "rgba(245,237,216,0.6)" }} />
          </div>
          <div>
            <p
              className="text-xl font-semibold"
              style={{ color: "rgba(245,237,216,0.7)", fontFamily: "var(--font-serif)" }}
            >
              Just me
            </p>
            <p
              className="text-xs mt-1"
              style={{
                color: "rgba(245,237,216,0.35)",
                fontFamily: "var(--font-sans)",
              }}
            >
              No food this time
            </p>
          </div>
        </motion.button>
      </div>

      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-sm transition-colors duration-200 hover:opacity-80"
        style={{ color: "rgba(245,237,216,0.4)", fontFamily: "var(--font-sans)" }}
      >
        <ArrowLeft size={16} />
        Back
      </button>
    </motion.div>
  );
}
