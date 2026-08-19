"use client";

import { useRef, useState } from "react";
import { AlertTriangle, TrendingDown, CheckCircle } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

const weekData = [
  { day: "Mon", load: 45, status: "good" },
  { day: "Tue", load: 91, status: "danger" },
  { day: "Wed", load: 72, status: "warning" },
  { day: "Thu", load: 58, status: "good" },
  { day: "Fri", load: 65, status: "warning" },
  { day: "Sat", load: 20, status: "good" },
  { day: "Sun", load: 15, status: "good" },
];

function DayCard({
  day,
  load,
  status,
  isFlipped,
  onClick,
}: {
  day: string;
  load: number;
  status: string;
  isFlipped: boolean;
  onClick: () => void;
}) {
  const getStatusColor = () => {
    switch (status) {
      case "danger":
        return "from-destructive/20 to-destructive/5 border-destructive/50";
      case "warning":
        return "from-warning/20 to-warning/5 border-warning/50";
      default:
        return "from-accent/20 to-accent/5 border-accent/50";
    }
  };

  const getStatusGlow = () => {
    switch (status) {
      case "danger":
        return "shadow-[0_0_30px_rgba(255,0,85,0.3)]";
      case "warning":
        return "shadow-[0_0_30px_rgba(255,107,53,0.3)]";
      default:
        return "shadow-[0_0_30px_rgba(0,255,136,0.2)]";
    }
  };

  const getLoadColor = () => {
    switch (status) {
      case "danger":
        return "text-destructive";
      case "warning":
        return "text-warning";
      default:
        return "text-accent";
    }
  };

  return (
    <div
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
      role="button"
      tabIndex={0}
      className="perspective-1000 cursor-pointer"
    >
      <div
        className={`relative w-full h-32 transition-transform duration-500 transform-style-preserve-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          className={`absolute inset-0 rounded-xl bg-gradient-to-br ${getStatusColor()} border p-4 flex flex-col justify-between backface-hidden ${getStatusGlow()}`}
          style={{ backfaceVisibility: "hidden" }}
        >
          <span className="text-sm font-medium text-foreground">{day}</span>
          <div className="flex items-end justify-between">
            <span className={`text-3xl font-mono font-bold ${getLoadColor()}`}>
              {load}
            </span>
            <span className="text-xs text-muted-foreground">/100</span>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-xl glass border border-border/50 p-4 flex flex-col justify-center items-center backface-hidden rotate-y-180"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {status === "danger" ? (
            <>
              <AlertTriangle className="w-8 h-8 text-destructive mb-2" />
              <span className="text-xs text-center text-muted-foreground">
                Danger Zone
              </span>
            </>
          ) : status === "warning" ? (
            <>
              <TrendingDown className="w-8 h-8 text-warning mb-2" />
              <span className="text-xs text-center text-muted-foreground">
                Monitor
              </span>
            </>
          ) : (
            <>
              <CheckCircle className="w-8 h-8 text-accent mb-2" />
              <span className="text-xs text-center text-muted-foreground">
                Optimal
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function LoadGraph({ isVisible }: { isVisible: boolean }) {
  const points = [45, 91, 72, 58, 65, 20, 15];
  const maxLoad = 100;
  const width = 280;
  const height = 100;
  const padding = 10;

  const getPath = () => {
    const stepX = (width - padding * 2) / (points.length - 1);
    return points
      .map((point, index) => {
        const x = padding + index * stepX;
        const y = height - padding - (point / maxLoad) * (height - padding * 2);
        return `${index === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .join(" ");
  };

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto"
      style={{ maxHeight: "100px" }}
    >
      {/* Grid lines */}
      {[25, 50, 75].map((y) => (
        <line
          key={y}
          x1={padding}
          y1={height - padding - (y / maxLoad) * (height - padding * 2)}
          x2={width - padding}
          y2={height - padding - (y / maxLoad) * (height - padding * 2)}
          stroke="rgba(255,255,255,0.05)"
          strokeDasharray="4 4"
        />
      ))}

      {/* Gradient fill */}
      <defs>
        <linearGradient id="loadGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(0,212,255,0.3)" />
          <stop offset="100%" stopColor="rgba(0,212,255,0)" />
        </linearGradient>
      </defs>

      {/* Fill area */}
      <path
        d={`${getPath()} L ${width - padding} ${height - padding} L ${padding} ${height - padding} Z`}
        fill="url(#loadGradient)"
        className={`transition-opacity duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
      />

      {/* Line */}
      <path
        d={getPath()}
        fill="none"
        stroke="#00d4ff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
        style={{
          strokeDasharray: 500,
          strokeDashoffset: isVisible ? 0 : 500,
          transition: "stroke-dashoffset 2s ease-out",
        }}
      />

      {/* Data points */}
      {points.map((point, index) => {
        const stepX = (width - padding * 2) / (points.length - 1);
        const x = padding + index * stepX;
        const y = height - padding - (point / maxLoad) * (height - padding * 2);
        const status = point > 80 ? "danger" : point > 60 ? "warning" : "good";
        const color =
          status === "danger"
            ? "#ff0055"
            : status === "warning"
              ? "#ff6b35"
              : "#00ff88";

        return (
          <circle
            key={index}
            cx={x}
            cy={y}
            r="4"
            fill={color}
            className={`transition-all duration-500 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
            style={{ transitionDelay: `${index * 100 + 500}ms` }}
          />
        );
      })}
    </svg>
  );
}

export function SolutionSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { threshold: 0.2 });
  const [flippedCard, setFlippedCard] = useState<number | null>(null);
  const [showAlert, setShowAlert] = useState(false);

  // Show alert after a delay when section comes into view
  useState(() => {
    if (isInView) {
      const timer = setTimeout(() => setShowAlert(true), 1500);
      return () => clearTimeout(timer);
    }
  });

  return (
    <section ref={ref} className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[#080812] to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,212,255,0.05)_0%,_transparent_70%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-gradient">See The Future</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Know your cognitive load before it becomes a problem. Tap any day to
            see details.
          </p>
        </div>

        {/* Dashboard mockup */}
        <div
          className={`max-w-4xl mx-auto transition-all duration-700 delay-300 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="glass rounded-2xl border border-border/50 p-6 sm:p-8 relative overflow-hidden">
            {/* Dashboard header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Weekly Overview
                </h3>
                <p className="text-sm text-muted-foreground">
                  Feb 3 - Feb 9, 2026
                </p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="text-muted-foreground">Good</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-warning" />
                  <span className="text-muted-foreground">Warning</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <span className="text-muted-foreground">Danger</span>
                </div>
              </div>
            </div>

            {/* Week grid */}
            <div className="grid grid-cols-7 gap-3 mb-8">
              {weekData.map((day, index) => (
                <DayCard
                  key={day.day}
                  day={day.day}
                  load={day.load}
                  status={day.status}
                  isFlipped={flippedCard === index}
                  onClick={() =>
                    setFlippedCard(flippedCard === index ? null : index)
                  }
                />
              ))}
            </div>

            {/* Graph */}
            <div className="glass rounded-xl p-4 mb-4">
              <h4 className="text-sm font-medium text-muted-foreground mb-4">
                Load Trend
              </h4>
              <LoadGraph isVisible={isInView} />
            </div>

            {/* Alert popup */}
            <div
              className={`absolute top-4 right-4 glass rounded-xl border border-destructive/50 p-4 max-w-xs transition-all duration-500 ${
                isInView
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-10"
              }`}
              style={{ transitionDelay: "1.5s" }}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-destructive/20 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    Tuesday: 91/100
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    DANGER ZONE - Consider rescheduling
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
