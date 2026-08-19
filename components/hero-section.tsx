"use client";

import React from "react";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, Sparkles } from "lucide-react";
import { joinWaitlist } from "@/app/actions/waitlist";

const BrainSphere = dynamic(
  () => import("./brain-sphere").then((mod) => mod.BrainSphere),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[#00ff88]/20 to-[#00d4ff]/20 animate-pulse" />
      </div>
    ),
  }
);

function AnimatedCounter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span className="font-mono">{count.toLocaleString()}</span>;
}

export function HeroSection() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cognitiveLoad, setCognitiveLoad] = useState(0.91);

  useEffect(() => {
    const interval = setInterval(() => {
      setCognitiveLoad((prev) => {
        const newLoad = prev - 0.02;
        if (newLoad <= 0.67) {
          clearInterval(interval);
          return 0.67;
        }
        return newLoad;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setError(null);

    const result = await joinWaitlist(email, "hero");

    setIsSubmitting(false);

    if (result.success) {
      setIsSubmitted(true);
    } else {
      setError(result.error || "Something went wrong");
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Aurora background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0f0f1a] to-[#0a0a0f]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,212,255,0.1)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(168,85,247,0.08)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(0,255,136,0.05)_0%,_transparent_50%)]" />
      </div>

      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen py-20">
          {/* 3D Visualization */}
          <div className="order-1 lg:order-1 h-[400px] lg:h-[600px] relative">
            <BrainSphere cognitiveLoad={cognitiveLoad} />
            {/* Glow effect behind sphere */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className="w-64 h-64 rounded-full blur-3xl transition-colors duration-500"
                style={{
                  backgroundColor:
                    cognitiveLoad > 0.8
                      ? "rgba(255, 0, 85, 0.2)"
                      : cognitiveLoad > 0.6
                        ? "rgba(255, 255, 0, 0.15)"
                        : "rgba(0, 255, 136, 0.2)",
                }}
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-2 lg:order-2 space-y-8">
            {/* Logo */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="text-gradient-cyan">Headroom</span>
              </h1>
            </div>

            {/* Headline */}
            <div
              className="animate-fade-in-up space-y-4"
              style={{ animationDelay: "0.2s" }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
                Know Your Cognitive Capacity{" "}
                <span className="text-destructive">Before</span> You Clip
              </h2>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-lg">
                Track meetings. Measure load. Prevent burnout.
              </p>
            </div>

            {/* Animated Metrics */}
            <div
              className="animate-fade-in-up flex flex-wrap gap-6"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="glass rounded-xl px-5 py-4 flex items-center gap-3">
                <div className="text-2xl font-mono">
                  <span className="text-destructive">91%</span>
                  <span className="text-muted-foreground mx-2">→</span>
                  <span className="text-accent">67%</span>
                </div>
                <span className="text-sm text-muted-foreground">load reduction</span>
              </div>
              <div className="glass rounded-xl px-5 py-4 flex items-center gap-3">
                <div className="text-2xl font-mono text-accent">
                  <AnimatedCounter end={2847} />
                </div>
                <span className="text-sm text-muted-foreground">
                  engineers saved from burnout
                </span>
              </div>
            </div>

            {/* Email Capture */}
            <div
              className="animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              {!isSubmitted ? (
                <div className="space-y-3 max-w-lg">
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col sm:flex-row gap-3"
                  >
                    <div className="relative flex-1">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setError(null);
                        }}
                        placeholder="Enter your email"
                        className={`w-full px-5 py-4 rounded-xl bg-secondary/50 border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all ${
                          error
                            ? "border-destructive focus:border-destructive focus:ring-destructive/20"
                            : "border-border focus:border-primary focus:ring-primary/20"
                        }`}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group px-6 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold flex items-center justify-center gap-2 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,212,255,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      ) : (
                        <>
                          Get Early Access
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </form>
                  {error && (
                    <p className="text-sm text-destructive animate-fade-in">
                      {error}
                    </p>
                  )}
                </div>
              ) : (
                <div className="glass rounded-xl px-6 py-5 max-w-lg flex items-center gap-3 border-accent/50 bg-accent/5">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {"You're on the list!"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {"We'll be in touch soon."}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Beta Badge */}
            <div
              className="animate-fade-in-up animate-float"
              style={{ animationDelay: "0.5s" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/30 bg-primary/5">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-sm font-medium text-foreground">
                  First 50 beta users free forever
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 rounded-full bg-muted-foreground/50 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
