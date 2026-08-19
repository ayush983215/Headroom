"use client";

import { useRef } from "react";
import { useInView } from "@/hooks/use-in-view";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "I used to schedule back-to-back meetings without thinking twice. Headroom showed me I was running at 95% capacity every Tuesday. Now I protect those days.",
    name: "Sarah Chen",
    role: "Engineering Manager",
    company: "Stripe",
    gradient: "from-primary to-accent",
  },
  {
    quote:
      "The two-week forecast saved me. I saw a burnout cliff coming and moved three meetings. That simple change kept me productive for the whole quarter.",
    name: "Marcus Johnson",
    role: "Senior IC",
    company: "Vercel",
    gradient: "from-accent to-[#a855f7]",
  },
  {
    quote:
      "Finally, data to back up what I've felt for years. Context switching costs are real, and now I can show my team exactly why focus time matters.",
    name: "Emily Rodriguez",
    role: "Product Manager",
    company: "Linear",
    gradient: "from-[#a855f7] to-primary",
  },
];

function TestimonialCard({
  testimonial,
  index,
  isInView,
}: {
  testimonial: (typeof testimonials)[0];
  index: number;
  isInView: boolean;
}) {
  const rotations = [-2, 1, -1];
  const delays = [0, 150, 300];

  return (
    <div
      className={`group relative transition-all duration-700 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{
        transitionDelay: `${delays[index]}ms`,
        transform: isInView ? `rotate(${rotations[index]}deg)` : "rotate(0deg)",
      }}
    >
      <div className="relative p-8 rounded-2xl glass border border-border/50 transition-all duration-500 hover:rotate-0 hover:-translate-y-4 hover:shadow-[0_30px_60px_-15px_rgba(0,212,255,0.2)] hover:border-primary/30">
        {/* Quote icon */}
        <div className="absolute -top-4 -left-2 w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
          <Quote className="w-6 h-6 text-primary" />
        </div>

        {/* Quote */}
        <blockquote className="text-lg text-foreground leading-relaxed mb-8 mt-4">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>

        {/* Author */}
        <div className="flex items-center gap-4">
          {/* Avatar placeholder with gradient */}
          <div
            className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-primary-foreground font-bold text-lg`}
          >
            {testimonial.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div>
            <p className="font-semibold text-foreground">{testimonial.name}</p>
            <p className="text-sm text-muted-foreground">
              {testimonial.role} at {testimonial.company}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { threshold: 0.2 });

  return (
    <section ref={ref} className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[#0f0f1a] to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(168,85,247,0.08)_0%,_transparent_60%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            <span className="text-foreground">Built For People Who </span>
            <br className="hidden sm:block" />
            <span className="text-gradient">Refuse To Burn Out Again</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
