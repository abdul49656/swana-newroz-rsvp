"use client";

interface ProgressBarProps {
  progress: number; // 0–100
  totalSegments: number;
  currentSegment: number;
}

export default function ProgressBar({
  progress,
  totalSegments,
  currentSegment,
}: ProgressBarProps) {
  return (
    <div className="w-full max-w-lg mx-auto px-4">
      {/* Segment dots */}
      <div className="flex items-center gap-2 mb-2">
        {Array.from({ length: totalSegments }).map((_, i) => (
          <div
            key={i}
            className="flex-1 flex items-center gap-2"
          >
            <div
              className="h-1 flex-1 rounded-full overflow-hidden"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: i < currentSegment ? "100%" : i === currentSegment - 1 ? "100%" : "0%",
                  background:
                    i < currentSegment
                      ? "linear-gradient(90deg, #C83050, #F0C040)"
                      : "transparent",
                  boxShadow: i < currentSegment ? "0 0 8px rgba(240,192,64,0.5)" : "none",
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Step counter */}
      <div className="flex justify-between items-center">
        <span
          className="text-xs tracking-widest uppercase"
          style={{ color: "rgba(240,192,64,0.6)", fontFamily: "var(--font-sans)" }}
        >
          Step {currentSegment} of {totalSegments}
        </span>
        <span
          className="text-xs"
          style={{ color: "rgba(245,237,216,0.35)", fontFamily: "var(--font-sans)" }}
        >
          {Math.round(progress)}% complete
        </span>
      </div>
    </div>
  );
}
