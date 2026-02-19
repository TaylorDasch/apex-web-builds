"use client";

import Image from "next/image";
import { ExternalLink, Gauge, Smartphone, TrendingUp } from "lucide-react";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { GlassCard } from "@/components/shared/glass-card";
import { useIntersection } from "@/hooks/use-intersection";
import { useCounter } from "@/hooks/use-counter";

function AnimatedScore({
  target,
  suffix,
  label,
}: {
  target: number;
  suffix: string;
  label: string;
}) {
  const [ref, isInView] = useIntersection({ triggerOnce: true });
  const value = useCounter({ target, duration: 2000, enabled: isInView });

  return (
    <div ref={ref} className="text-center">
      <div className="flex items-baseline justify-center gap-0.5">
        <span className="font-mono text-3xl font-bold text-accent-emerald">
          {value}
        </span>
        <span className="font-mono text-sm text-text-muted">{suffix}</span>
      </div>
      <p className="mt-1 text-xs text-text-dim">{label}</p>
    </div>
  );
}

export function DemoSection() {
  return (
    <section className="px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-5xl">
        <AnimatedReveal>
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent-emerald">
              See It in Action
            </span>
            <h2 className="text-4xl font-bold tracking-tight lg:text-5xl">
              This Is What{" "}
              <span className="gradient-text">Your Site Could Look Like.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-text-muted">
              Real client. Real results. Built with our Premium Build package.
            </p>
          </div>
        </AnimatedReveal>

        <AnimatedReveal delay={0.15}>
          <GlassCard spotlight className="overflow-hidden p-0">
            <div className="grid gap-0 lg:grid-cols-5">
              {/* Browser mockup */}
              <div className="lg:col-span-3">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 border-b border-border-subtle px-4 py-3">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-text-dim/30" />
                    <div className="h-3 w-3 rounded-full bg-text-dim/30" />
                    <div className="h-3 w-3 rounded-full bg-text-dim/30" />
                  </div>
                  <div className="flex flex-1 items-center gap-2 rounded-md bg-bg-primary/60 px-3 py-1.5 text-xs text-text-muted">
                    <span className="text-accent-emerald">https://</span>
                    sicarubeauty.com
                  </div>
                </div>

                {/* Site preview area */}
                <div className="relative aspect-[16/10] bg-bg-primary">
                  <Image
                    src="/sicaru-preview.png"
                    alt="Sicaru Beauty — Built by Apex Web Builds"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    quality={90}
                  />

                  {/* Visit link overlay */}
                  <a
                    href="https://sicarubeauty.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-bg-primary/80 px-3 py-1.5 text-xs text-text-muted backdrop-blur-sm transition-colors hover:text-accent-emerald"
                  >
                    Visit live site
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Stats sidebar */}
              <div className="flex flex-col justify-center gap-8 border-t border-border-subtle p-8 lg:col-span-2 lg:border-l lg:border-t-0">
                <div>
                  <h3 className="mb-6 text-lg font-bold">
                    Performance Metrics
                  </h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-emerald/10">
                        <Gauge className="h-4 w-4 text-accent-emerald" />
                      </div>
                      <AnimatedScore
                        target={98}
                        suffix="/100"
                        label="PageSpeed Score"
                      />
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-emerald/10">
                        <Smartphone className="h-4 w-4 text-accent-emerald" />
                      </div>
                      <div className="text-center">
                        <p className="font-mono text-3xl font-bold text-accent-emerald">
                          100%
                        </p>
                        <p className="mt-1 text-xs text-text-dim">
                          Mobile Optimized
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-emerald/10">
                        <TrendingUp className="h-4 w-4 text-accent-emerald" />
                      </div>
                      <AnimatedScore
                        target={3}
                        suffix="x"
                        label="More Bookings"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-border-subtle pt-6">
                  <p className="text-xs leading-relaxed text-text-dim">
                    Built with our{" "}
                    <span className="font-semibold text-accent-gold">
                      Premium Build
                    </span>{" "}
                    package. Custom animations, AI-powered features, and full
                    SEO — from first conversation to launch in under 10 days.
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>
        </AnimatedReveal>
      </div>
    </section>
  );
}
