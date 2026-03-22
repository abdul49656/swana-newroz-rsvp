"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FloatingBackground from "@/components/FloatingBackground";
import ProgressBar from "@/components/ProgressBar";
import WelcomeStep from "@/components/steps/WelcomeStep";
import FirstNameStep from "@/components/steps/FirstNameStep";
import LastNameStep from "@/components/steps/LastNameStep";
import FoodQuestionStep from "@/components/steps/FoodQuestionStep";
import FoodTypeStep from "@/components/steps/FoodTypeStep";
import ServingsStep from "@/components/steps/ServingsStep";
import SuccessStep from "@/components/steps/SuccessStep";

export type FormData = {
  firstName: string;
  lastName: string;
  bringingFood: boolean | null;
  foodType: "appetizer" | "main" | "dessert" | null;
  servings: number | null;
};

type Step =
  | "welcome"
  | "firstName"
  | "lastName"
  | "foodQuestion"
  | "foodType"
  | "servings"
  | "success";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "60%" : "-60%",
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-60%" : "60%",
    opacity: 0,
    scale: 0.96,
  }),
};

const transition = {
  type: "spring" as const,
  stiffness: 280,
  damping: 28,
  mass: 0.9,
};

export default function RSVPForm() {
  const [step, setStep] = useState<Step>("welcome");
  const [direction, setDirection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    bringingFood: null,
    foodType: null,
    servings: null,
  });

  const goTo = (next: Step, dir = 1) => {
    setDirection(dir);
    setStep(next);
  };

  const update = (data: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const handleSubmit = async (finalData: FormData) => {
    setIsSubmitting(true);
    try {
      await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });
    } catch {
      // Silent fail — still show success
    } finally {
      setIsSubmitting(false);
      goTo("success");
    }
  };

  // Progress calculation
  const totalSegments = formData.bringingFood ? 5 : 3;
  const stepIndexMap: Partial<Record<Step, number>> = {
    firstName: 1,
    lastName: 2,
    foodQuestion: 3,
    foodType: 4,
    servings: 5,
  };
  const currentSegment = stepIndexMap[step] ?? 0;
  const progress = totalSegments > 0 ? (currentSegment / totalSegments) * 100 : 0;

  const showProgress = step !== "welcome" && step !== "success";

  const renderStep = () => {
    switch (step) {
      case "welcome":
        return <WelcomeStep onNext={() => goTo("firstName")} />;

      case "firstName":
        return (
          <FirstNameStep
            value={formData.firstName}
            onNext={(v) => {
              update({ firstName: v });
              goTo("lastName");
            }}
            onBack={() => goTo("welcome", -1)}
          />
        );

      case "lastName":
        return (
          <LastNameStep
            value={formData.lastName}
            firstName={formData.firstName}
            onNext={(v) => {
              update({ lastName: v });
              goTo("foodQuestion");
            }}
            onBack={() => goTo("firstName", -1)}
          />
        );

      case "foodQuestion":
        return (
          <FoodQuestionStep
            value={formData.bringingFood}
            firstName={formData.firstName}
            lastName={formData.lastName}
            onNext={(bringing) => {
              update({ bringingFood: bringing });
              if (bringing) {
                goTo("foodType");
              } else {
                const final = { ...formData, bringingFood: false, foodType: null, servings: null };
                setFormData(final);
                handleSubmit(final);
              }
            }}
            onBack={() => goTo("lastName", -1)}
          />
        );

      case "foodType":
        return (
          <FoodTypeStep
            value={formData.foodType}
            onNext={(v) => {
              update({ foodType: v });
              goTo("servings");
            }}
            onBack={() => goTo("foodQuestion", -1)}
          />
        );

      case "servings":
        return (
          <ServingsStep
            value={formData.servings}
            onNext={(v) => {
              const final = { ...formData, servings: v };
              setFormData(final);
              handleSubmit(final);
            }}
            onBack={() => goTo("foodType", -1)}
          />
        );

      case "success":
        return <SuccessStep formData={formData} />;
    }
  };

  return (
    <div className="relative min-h-dvh flex flex-col">
      <FloatingBackground />

      {/* Progress bar */}
      <AnimatePresence>
        {showProgress && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-0 left-0 right-0 z-50 pt-4 pb-2"
            style={{ background: "linear-gradient(to bottom, rgba(6,6,15,0.9) 0%, transparent 100%)" }}
          >
            <ProgressBar
              progress={progress}
              totalSegments={totalSegments}
              currentSegment={currentSegment}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submitting overlay */}
      <AnimatePresence>
        {isSubmitting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: "rgba(6,6,15,0.7)", backdropFilter: "blur(8px)" }}
          >
            <div className="flex flex-col items-center gap-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-10 h-10 rounded-full border-2 border-transparent"
                style={{
                  borderTopColor: "#F0C040",
                  borderRightColor: "rgba(240,192,64,0.3)",
                }}
              />
              <p
                className="text-sm tracking-widest uppercase"
                style={{ color: "rgba(240,192,64,0.7)", fontFamily: "var(--font-sans)" }}
              >
                Saving...
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div
        className={`relative z-10 flex-1 flex items-center justify-center w-full ${
          showProgress ? "pt-24" : "pt-0"
        } pb-10 px-4`}
      >
        <div className="w-full max-w-lg">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={transition}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
