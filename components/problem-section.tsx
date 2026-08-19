"use client";

import React from "react"

import { useRef } from "react";
import { Calendar, Brain, Flame } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

interface ProblemCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
  iconColor: string;
}

function ProblemCard({
  icon,
  title,
  description,
  delay,
  iconColor,
}: ProblemCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { threshold: 0.3 });

  return (
    <div
      ref={ref}
      className={`group relative p-6 sm:p-8 rounded-2xl glass border border-border/50 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(0,212,255,0.2)] ${
        isInView
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-10"
      }`}
      style={{
        transitionDelay: isInView ? `${delay}ms` : "0ms",
      }}
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10 space-y-4">
        <div
          className={`w-14 h-14 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${iconColor}`}
        >
          {icon}
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export function ProblemSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const isTitleInView = useInView(titleRef, { threshold: 0.5 });

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[#0f0f18] to-background" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            isTitleInView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">{"You're"} </span>
            <span className="text-gradient">Flying Blind</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Calendar apps show time. But time is not the same as cognitive load.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          <ProblemCard
            icon={<Calendar className="w-7 h-7 text-primary" />}
            title="Time ≠ Load"
            description="A 30-minute interview drains you more than 2 hours of deep work. Your calendar can't tell the difference."
            delay={0}
            iconColor="bg-primary/10"
          />
          <ProblemCard
            icon={<Brain className="w-7 h-7 text-warning" />}
            title="3×30min ≠ 1×90min"
            description="Context switching multiplies cognitive cost. Three short meetings aren't the same as one focused session."
            delay={150}
            iconColor="bg-warning/10"
          />
          <ProblemCard
            icon={<Flame className="w-7 h-7 text-destructive" />}
            title="Burnout Hits Before You See It"
            description="By the time you feel exhausted, it's too late. The damage compounds invisibly over weeks."
            delay={300}
            iconColor="bg-destructive/10"
          />
        </div>
      </div>
    </section>
  );
}
