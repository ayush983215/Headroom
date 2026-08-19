"use client";

import React from "react"

import { useRef, useState } from "react";
import { useInView } from "@/hooks/use-in-view";
import { ArrowRight, CheckCircle, Sparkles } from "lucide-react";

export function FinalCtaSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { threshold: 0.3 });
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section
      ref={ref}
      className="relative py-32 sm:py-40 overflow-hidden"
    >
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0f0f1a] to-[#0a0a0f]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(0,212,255,0.15)_0%,_transparent_50%)] animate-aurora" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(0,255,136,0.1)_0%,_transparent_50%)] animate-aurora" style={{ animationDelay: "-5s" }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(168,85,247,0.08)_0%,_transparent_60%)]" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            <span className="text-foreground">Stop Guessing.</span>
            <br />
            <span className="text-gradient">Start Measuring.</span>
          </h2>

          <p
            className={`text-xl sm:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            Join thousands of engineers who protect their cognitive health with
            data, not guesswork.
          </p>

          {/* Email capture */}
          <div
            className={`transition-all duration-700 delay-400 ${
              isInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            {!isSubmitted ? (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto"
              >
                <div className="relative flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-6 py-5 rounded-2xl bg-secondary/50 border border-border text-foreground text-lg placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    required
                  />
                  {/* Glow effect on focus */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 focus-within:opacity-100 blur-xl transition-opacity -z-10" />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative px-8 py-5 rounded-2xl font-semibold text-lg overflow-hidden transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {/* Animated gradient border */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-gradient rounded-2xl" />
                  <div className="absolute inset-[2px] bg-background rounded-[14px]" />
                  <span className="relative flex items-center justify-center gap-2 text-foreground">
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-foreground/30 border-t-foreground rounded-full animate-spin" />
                    ) : (
                      <>
                        Get Early Access
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </span>
                </button>
              </form>
            ) : (
              <div className="glass rounded-2xl px-8 py-6 max-w-md mx-auto flex items-center gap-4 border-accent/50 bg-accent/5">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-accent" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-foreground text-lg">
                    {"You're in!"}
                  </p>
                  <p className="text-muted-foreground">
                    Check your inbox for next steps.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Trust indicators */}
          <div
            className={`mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground transition-all duration-700 delay-600 ${
              isInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-warning" />
              <span>SOC 2 compliant</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
