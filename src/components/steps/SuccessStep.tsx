"use client";

import { motion } from "framer-motion";
import { Calendar, CheckCircle2 } from "lucide-react";
import type { FormData } from "@/components/RSVPForm";

interface SuccessStepProps {
  formData: FormData;
}

const FOOD_TYPE_LABELS: Record<string, string> = {
  appetizer: "Appetizer 🥗",
  main: "Main Meal 🍲",
  dessert: "Dessert 🍯",
};

const stagger = {
  container: {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  },
  item: {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  },
};

export default function SuccessStep({ formData }: SuccessStepProps) {
  return (
    <motion.div
      variants={stagger.container}
      initial="hidden"
      animate="show"
      className="flex flex-col items-center text-center px-2"
    >
      {/* Check icon */}
      <motion.div
        variants={stagger.item}
        className="mb-6"
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
          className="relative"
        >
          <div
            className="absolute inset-0 rounded-full blur-2xl opacity-50"
            style={{ background: "radial-gradient(circle, #2EC87A 0%, transparent 70%)" }}
          />
          <CheckCircle2
            size={72}
            className="relative z-10"
            style={{ color: "#2EC87A" }}
            strokeWidth={1.5}
          />
        </motion.div>
      </motion.div>

      {/* نوروز مبارک */}
      <motion.div variants={stagger.item}>
        <p
          className="text-3xl md:text-4xl mb-1"
          dir="rtl"
          style={{
            color: "#F0C040",
            fontFamily: "var(--font-serif)",
            fontWeight: 300,
            textShadow: "0 0 30px rgba(240,192,64,0.35)",
          }}
        >
          نوروز مبارک!
        </p>
      </motion.div>

      <motion.div variants={stagger.item}>
        <h1
          className="text-4xl md:text-6xl leading-tight mb-2"
          style={{ fontFamily: "var(--font-serif)", color: "#F5EDD8", fontWeight: 300 }}
        >
          You&apos;re all set,{" "}
          <span style={{ color: "#F0C040" }}>{formData.firstName}</span>!
        </h1>
        <p
          className="text-base md:text-lg"
          style={{ color: "rgba(245,237,216,0.55)", fontFamily: "var(--font-sans)" }}
        >
          We&apos;re so excited to celebrate with you.
        </p>
      </motion.div>

      {/* Ornament */}
      <motion.div variants={stagger.item} className="w-full max-w-xs my-6">
        <div className="ornament-line">
          <span className="text-xs" style={{ color: "rgba(240,192,64,0.5)" }}>✦</span>
        </div>
      </motion.div>

      {/* Summary card */}
      <motion.div
        variants={stagger.item}
        className="glass-card p-6 w-full max-w-sm text-left mb-8"
      >
        <p
          className="text-xs tracking-[0.3em] uppercase mb-4"
          style={{ color: "rgba(240,192,64,0.5)", fontFamily: "var(--font-sans)" }}
        >
          Your RSVP
        </p>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span
              className="text-sm"
              style={{ color: "rgba(245,237,216,0.5)", fontFamily: "var(--font-sans)" }}
            >
              Name
            </span>
            <span
              className="text-base font-medium"
              style={{ color: "#F5EDD8", fontFamily: "var(--font-serif)" }}
            >
              {formData.firstName} {formData.lastName}
            </span>
          </div>

          <div
            className="h-px"
            style={{ background: "rgba(255,255,255,0.06)" }}
          />

          <div className="flex justify-between items-center">
            <span
              className="text-sm"
              style={{ color: "rgba(245,237,216,0.5)", fontFamily: "var(--font-sans)" }}
            >
              Bringing food
            </span>
            <span
              className="text-base"
              style={{
                color: formData.bringingFood ? "#2EC87A" : "rgba(245,237,216,0.6)",
                fontFamily: "var(--font-serif)",
              }}
            >
              {formData.bringingFood ? "Yes" : "No"}
            </span>
          </div>

          {formData.bringingFood && formData.foodType && (
            <>
              <div
                className="h-px"
                style={{ background: "rgba(255,255,255,0.06)" }}
              />
              <div className="flex justify-between items-center">
                <span
                  className="text-sm"
                  style={{ color: "rgba(245,237,216,0.5)", fontFamily: "var(--font-sans)" }}
                >
                  Dish type
                </span>
                <span
                  className="text-base"
                  style={{ color: "#F0C040", fontFamily: "var(--font-serif)" }}
                >
                  {FOOD_TYPE_LABELS[formData.foodType]}
                </span>
              </div>
              <div
                className="h-px"
                style={{ background: "rgba(255,255,255,0.06)" }}
              />
              <div className="flex justify-between items-center">
                <span
                  className="text-sm"
                  style={{ color: "rgba(245,237,216,0.5)", fontFamily: "var(--font-sans)" }}
                >
                  Feeds
                </span>
                <span
                  className="text-base"
                  style={{ color: "#F0C040", fontFamily: "var(--font-serif)" }}
                >
                  {formData.servings} {formData.servings === 1 ? "person" : "people"}
                </span>
              </div>
            </>
          )}
        </div>
      </motion.div>

      {/* Event date reminder */}
      <motion.div variants={stagger.item}>
        <div
          className="flex items-center gap-2 justify-center px-5 py-3 rounded-full"
          style={{ background: "rgba(240,192,64,0.08)", border: "1px solid rgba(240,192,64,0.2)" }}
        >
          <Calendar size={15} style={{ color: "rgba(240,192,64,0.7)" }} />
          <p
            className="text-sm tracking-wide"
            style={{ color: "rgba(240,192,64,0.7)", fontFamily: "var(--font-sans)" }}
          >
            Friday, April 27th, 2026
          </p>
        </div>
      </motion.div>

      <motion.div variants={stagger.item} className="mt-6">
        <p
          className="text-sm"
          style={{ color: "rgba(245,237,216,0.28)", fontFamily: "var(--font-sans)" }}
        >
          Spread the word ✦ Bring the fire 🔥
        </p>
      </motion.div>
    </motion.div>
  );
}
