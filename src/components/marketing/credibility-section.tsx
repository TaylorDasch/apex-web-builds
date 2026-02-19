"use client";

import { Star } from "lucide-react";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { GlassCard } from "@/components/shared/glass-card";
import { useIntersection } from "@/hooks/use-intersection";
import { useCounter } from "@/hooks/use-counter";

const testimonials = [
  {
    quote:
      "We went from zero online presence to 23 new leads in the first month. The site paid for itself in the first week.",
    name: "Marcus D.",
    business: "Concrete & Foundations",
    metric: { value: 23, label: "new leads in month 1" },
  },
  {
    quote:
      "Our old site loaded in 9 seconds and looked terrible on phones. Now we get compliments on it every week — and the phone actually rings.",
    name: "James R.",
    business: "Tree Service",
    metric: { value: 340, label: "% increase in calls" },
  },
  {
    quote:
      "I was paying $200/mo for a site that didn't do anything. Apex built something better for a fraction of the cost and it actually brings in work.",
    name: "Sarah K.",
    business: "Pool Services",
    metric: { value: 47, label: "leads per month avg" },
  },
];

function MetricCounter({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  const [ref, isInView] = useIntersection({ triggerOnce: true });
  const count = useCounter({ target: value, duration: 2000, enabled: isInView });

  return (
    <div ref={ref} className="mt-4 flex items-baseline gap-1.5">
      <span className="font-mono text-2xl font-bold text-accent-emerald">
        {count}
        {value === 340 ? "%" : "+"}
      </span>
      <span className="text-xs text-text-dim">{label}</span>
    </div>
  );
}

export function CredibilitySection() {
  return (
    <section className="px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <AnimatedReveal>
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent-emerald">
              Don&rsquo;t Take Our Word for It
            </span>
            <h2 className="text-4xl font-bold tracking-tight lg:text-5xl">
              Real Results.{" "}
              <span className="gradient-text">Real Businesses.</span>
            </h2>
          </div>
        </AnimatedReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <AnimatedReveal key={t.name} delay={i * 0.15}>
              <GlassCard spotlight className="flex h-full flex-col">
                {/* Stars */}
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className="h-4 w-4 fill-accent-gold text-accent-gold"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="flex-1 text-sm leading-relaxed text-text-primary">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Metric */}
                <MetricCounter value={t.metric.value} label={t.metric.label} />

                {/* Attribution */}
                <div className="mt-4 border-t border-border-subtle pt-4">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-text-muted">{t.business}</p>
                </div>
              </GlassCard>
            </AnimatedReveal>
          ))}
        </div>

        {/* Trust indicators */}
        <AnimatedReveal delay={0.5}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-text-dim">
            <span>
              <span className="font-mono font-semibold text-text-muted">
                30+
              </span>{" "}
              sites delivered
            </span>
            <span className="hidden text-border-subtle sm:inline">|</span>
            <span>
              <span className="font-mono font-semibold text-text-muted">
                94%
              </span>{" "}
              client retention
            </span>
            <span className="hidden text-border-subtle sm:inline">|</span>
            <span>Serving Central Texas &amp; the Sun Belt</span>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
