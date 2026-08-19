"use client";

import { useRef } from "react";
import { Plug, Brain, Shield, ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

const steps = [
  {
    number: "01",
    title: "Connect",
    description: "Calendar + Slack + Browser",
    icon: Plug,
    color: "primary",
    details:
      "Seamlessly integrate with the tools you already use. We pull data from your calendar, Slack activity, and browser to understand your workday.",
  },
  {
    number: "02",
    title: "Analyze",
    description: "AI predicts cognitive load",
    icon: Brain,
    color: "accent",
    details:
      "Our ML model weighs meeting types, context switches, and historical patterns to calculate your true cognitive burden.",
  },
  {
    number: "03",
    title: "Protect",
    description: "Get warned 2 weeks ahead",
    icon: Shield,
    color: "warning",
    details:
      "Receive proactive alerts before burnout hits. Reschedule meetings, block focus time, and protect your mental bandwidth.",
  },
];

function StepCard({
  step,
  index,
  isInView,
}: {
  step: (typeof steps)[0];
  index: number;
  isInView: boolean;
}) {
  const Icon = step.icon;

  const getColorClasses = () => {
    switch (step.color) {
      case "primary":
        return {
          bg: "bg-primary/10",
          text: "text-primary",
          border: "border-primary/30",
          glow: "group-hover:shadow-[0_0_40px_rgba(0,212,255,0.3)]",
        };
      case "accent":
        return {
          bg: "bg-accent/10",
          text: "text-accent",
          border: "border-accent/30",
          glow: "group-hover:shadow-[0_0_40px_rgba(0,255,136,0.3)]",
        };
      case "warning":
        return {
          bg: "bg-warning/10",
          text: "text-warning",
          border: "border-warning/30",
          glow: "group-hover:shadow-[0_0_40px_rgba(255,107,53,0.3)]",
        };
      default:
        return {
          bg: "bg-primary/10",
          text: "text-primary",
          border: "border-primary/30",
          glow: "group-hover:shadow-[0_0_40px_rgba(0,212,255,0.3)]",
        };
    }
  };

  const colors = getColorClasses();

  return (
    <div
      className={`group relative transition-all duration-700 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      <div
        className={`relative h-full p-8 rounded-2xl glass border ${colors.border} transition-all duration-500 hover:-translate-y-2 ${colors.glow}`}
      >
        {/* Step number */}
        <span
          className={`absolute -top-4 -left-2 text-7xl font-bold opacity-10 ${colors.text}`}
        >
          {step.number}
        </span>

        {/* Icon */}
        <div
          className={`relative w-16 h-16 rounded-xl ${colors.bg} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}
        >
          <Icon className={`w-8 h-8 ${colors.text}`} />

          {/* Animated rings */}
          <div
            className={`absolute inset-0 rounded-xl border ${colors.border} animate-ping opacity-20`}
            style={{ animationDuration: "2s" }}
          />
        </div>

        {/* Content */}
        <h3 className="text-2xl font-bold text-foreground mb-2">{step.title}</h3>
        <p className={`text-lg font-medium ${colors.text} mb-4`}>
          {step.description}
        </p>
        <p className="text-muted-foreground leading-relaxed">{step.details}</p>

        {/* Data flow visualization */}
        {index < 2 && (
          <div className="hidden lg:flex absolute -right-8 top-1/2 -translate-y-1/2 z-10">
            <div className="flex items-center gap-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${colors.bg} animate-pulse`}
                  style={{ animationDelay: `${i * 200}ms` }}
                />
              ))}
              <ArrowRight className={`w-5 h-5 ${colors.text} ml-1`} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { threshold: 0.2 });

  return (
    <section ref={ref} className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[#0a0a14] to-background" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">How It </span>
            <span className="text-gradient">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to protect your cognitive health
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <StepCard key={step.number} step={step} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
