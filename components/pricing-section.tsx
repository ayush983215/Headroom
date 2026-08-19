"use client";

import { useRef, useState, useEffect } from "react";
import { useInView } from "@/hooks/use-in-view";
import { Sparkles, Clock } from "lucide-react";

function CountdownTimer() {
  // Target date: 14 days from now
  const [timeLeft, setTimeLeft] = useState({
    days: 14,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 14);

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / (1000 * 60)) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center gap-4">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} className="text-center">
          <div className="glass rounded-xl px-4 py-3 min-w-[70px]">
            <span className="text-3xl font-mono font-bold text-primary">
              {value.toString().padStart(2, "0")}
            </span>
          </div>
          <span className="text-xs text-muted-foreground mt-2 block capitalize">
            {unit}
          </span>
        </div>
      ))}
    </div>
  );
}

function AnimatedNumber({
  value,
  isInView,
}: {
  value: number;
  isInView: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const duration = 1500;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setDisplayValue(Math.floor(progress * value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  return <span className="font-mono">${displayValue}</span>;
}

export function PricingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { threshold: 0.3 });

  return (
    <section ref={ref} className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-[#0a0a14]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`max-w-3xl mx-auto text-center transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent/30 bg-accent/5 mb-8">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">
              Limited Time Offer
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8">
            <span className="text-foreground">Early Access: </span>
            <span className="text-accent">Free</span>
          </h2>

          {/* Pricing comparison */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-8 mb-12 transition-all duration-700 delay-200 ${
              isInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="glass rounded-2xl p-6 text-center">
              <p className="text-sm text-muted-foreground mb-2">After launch</p>
              <p className="text-4xl font-bold text-foreground">
                <AnimatedNumber value={20} isInView={isInView} />
                <span className="text-lg text-muted-foreground">/month</span>
              </p>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent blur-xl opacity-30" />
              <div className="relative glass rounded-2xl p-6 text-center border border-primary/50">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground text-xs font-semibold">
                  BEST VALUE
                </div>
                <p className="text-sm text-muted-foreground mb-2 mt-2">
                  First 50 beta users
                </p>
                <p className="text-4xl font-bold text-gradient">
                  Free Forever
                </p>
              </div>
            </div>
          </div>

          {/* Countdown */}
          <div
            className={`mb-8 transition-all duration-700 delay-400 ${
              isInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-muted-foreground" />
              <span className="text-muted-foreground">Beta launch in</span>
            </div>
            <CountdownTimer />
          </div>

          {/* Spots remaining */}
          <div
            className={`glass rounded-xl p-4 inline-flex items-center gap-3 transition-all duration-700 delay-600 ${
              isInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex -space-x-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-background"
                  style={{
                    backgroundPosition: `${i * 25}% 50%`,
                    backgroundSize: "200% 200%",
                  }}
                />
              ))}
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground">
                12 spots remaining
              </p>
              <p className="text-xs text-muted-foreground">
                38 people joined this week
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
