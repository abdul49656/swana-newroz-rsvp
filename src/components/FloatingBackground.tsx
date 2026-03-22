"use client";

const PARTICLES = [
  { id: 1, left: "4%", bottom: "2%", size: 3, color: "#F0C040", duration: "7s", delay: "0s", drift: "15px" },
  { id: 2, left: "9%", bottom: "8%", size: 2, color: "#FF8030", duration: "5.5s", delay: "0.8s", drift: "-12px" },
  { id: 3, left: "15%", bottom: "5%", size: 4, color: "#F0C040", duration: "8s", delay: "1.5s", drift: "20px" },
  { id: 4, left: "22%", bottom: "0%", size: 2, color: "#FFD966", duration: "6s", delay: "0.3s", drift: "-8px" },
  { id: 5, left: "28%", bottom: "12%", size: 3, color: "#C83050", duration: "7.5s", delay: "2s", drift: "10px" },
  { id: 6, left: "35%", bottom: "3%", size: 2, color: "#F0C040", duration: "5s", delay: "1.2s", drift: "-15px" },
  { id: 7, left: "42%", bottom: "7%", size: 5, color: "#FFD966", duration: "9s", delay: "0.6s", drift: "18px" },
  { id: 8, left: "48%", bottom: "1%", size: 2, color: "#FF8030", duration: "6.5s", delay: "3s", drift: "-10px" },
  { id: 9, left: "55%", bottom: "10%", size: 3, color: "#F0C040", duration: "7s", delay: "1.8s", drift: "12px" },
  { id: 10, left: "62%", bottom: "4%", size: 2, color: "#C83050", duration: "5.5s", delay: "0.4s", drift: "-20px" },
  { id: 11, left: "68%", bottom: "8%", size: 4, color: "#F0C040", duration: "8.5s", delay: "2.5s", drift: "16px" },
  { id: 12, left: "74%", bottom: "2%", size: 2, color: "#FFD966", duration: "6s", delay: "1s", drift: "-8px" },
  { id: 13, left: "80%", bottom: "6%", size: 3, color: "#FF8030", duration: "7s", delay: "3.5s", drift: "22px" },
  { id: 14, left: "86%", bottom: "0%", size: 2, color: "#F0C040", duration: "5s", delay: "0.7s", drift: "-14px" },
  { id: 15, left: "92%", bottom: "9%", size: 4, color: "#F0C040", duration: "8s", delay: "2.2s", drift: "10px" },
  { id: 16, left: "96%", bottom: "4%", size: 2, color: "#C83050", duration: "6s", delay: "1.6s", drift: "-12px" },
  { id: 17, left: "6%", bottom: "15%", size: 2, color: "#FFD966", duration: "9s", delay: "4s", drift: "14px" },
  { id: 18, left: "31%", bottom: "18%", size: 3, color: "#F0C040", duration: "10s", delay: "2.8s", drift: "-16px" },
  { id: 19, left: "57%", bottom: "20%", size: 2, color: "#FF8030", duration: "8s", delay: "1.4s", drift: "8px" },
  { id: 20, left: "78%", bottom: "14%", size: 3, color: "#F0C040", duration: "7.5s", delay: "3.2s", drift: "-10px" },
  { id: 21, left: "12%", bottom: "25%", size: 1.5, color: "#FFD966", duration: "11s", delay: "5s", drift: "12px" },
  { id: 22, left: "44%", bottom: "22%", size: 2, color: "#F0C040", duration: "9.5s", delay: "4.5s", drift: "-18px" },
  { id: 23, left: "71%", bottom: "28%", size: 1.5, color: "#C83050", duration: "12s", delay: "6s", drift: "14px" },
  { id: 24, left: "89%", bottom: "18%", size: 2, color: "#F0C040", duration: "8.5s", delay: "3.8s", drift: "-8px" },
  { id: 25, left: "2%", bottom: "30%", size: 2, color: "#FFD966", duration: "10s", delay: "7s", drift: "10px" },
];

export default function FloatingBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
    >
      {/* Geometric ornament — top right */}
      <div
        className="absolute top-8 right-8 opacity-[0.06]"
        style={{ animation: "spin-slow 60s linear infinite" }}
      >
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
          <polygon points="100,10 130,80 200,80 145,125 165,195 100,155 35,195 55,125 0,80 70,80" stroke="#F0C040" strokeWidth="1" fill="none" />
          <polygon points="100,30 122,82 178,82 133,116 150,172 100,138 50,172 67,116 22,82 78,82" stroke="#F0C040" strokeWidth="0.5" fill="none" />
        </svg>
      </div>

      {/* Geometric ornament — bottom left */}
      <div
        className="absolute bottom-8 left-8 opacity-[0.05]"
        style={{ animation: "spin-slow 80s linear infinite reverse" }}
      >
        <svg width="140" height="140" viewBox="0 0 140 140" fill="none">
          <polygon points="70,5 90,55 140,55 100,85 115,135 70,105 25,135 40,85 0,55 50,55" stroke="#F0C040" strokeWidth="1" fill="none" />
        </svg>
      </div>

      {/* Particles */}
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            bottom: p.bottom,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            "--duration": p.duration,
            "--delay": p.delay,
            "--drift": p.drift,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          } as React.CSSProperties}
        />
      ))}

      {/* Bottom ember glow overlay */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{
          background: "linear-gradient(to top, rgba(150, 40, 15, 0.12) 0%, transparent 100%)",
        }}
      />
    </div>
  );
}
