"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { services } from "@/lib/constants";
import { SectionHeading } from "@/components/shared/section-heading";
import { GlassCard } from "@/components/shared/glass-card";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { GlowButton } from "@/components/shared/glow-button";

type PricingMode = "upfront" | "monthly";

export function ServicesSection() {
  const [mode, setMode] = useState<PricingMode>("upfront");

  return (
    <section className="px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <AnimatedReveal>
          <SectionHeading
            badge="What We Build"
            heading="Three Ways to Start Growing."
          />
        </AnimatedReveal>

        {/* Toggle */}
        <AnimatedReveal delay={0.1}>
          <div className="mb-12 flex justify-center">
            <div className="relative inline-flex items-center rounded-full border border-border-subtle bg-glass-bg p-1 backdrop-blur-sm">
              {/* Sliding pill */}
              <motion.div
                className="absolute inset-y-1 rounded-full bg-accent-emerald/15"
                animate={{
                  left: mode === "upfront" ? "4px" : "50%",
                  right: mode === "upfront" ? "50%" : "4px",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />

              <button
                type="button"
                onClick={() => setMode("upfront")}
                className={`relative z-10 rounded-full px-6 py-2 text-sm font-medium transition-colors duration-200 ${
                  mode === "upfront"
                    ? "text-accent-emerald"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                Pay Upfront
              </button>
              <button
                type="button"
                onClick={() => setMode("monthly")}
                className={`relative z-10 rounded-full px-6 py-2 text-sm font-medium transition-colors duration-200 ${
                  mode === "monthly"
                    ? "text-accent-emerald"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                Monthly Plan
              </button>
            </div>
          </div>
        </AnimatedReveal>

        {/* Cards */}
        <div className="grid items-stretch gap-6 md:grid-cols-3">
          {services.map((service, i) => {
            const plan = service[mode];

            return (
              <AnimatedReveal key={service.id} delay={i * 0.15}>
                <GlassCard
                  featured={service.featured}
                  spotlight
                  className="flex h-full flex-col"
                >
                  {/* Tier label */}
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                    {service.tier}
                  </p>

                  {/* Price — animated swap */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${service.id}-${mode}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="mt-3"
                    >
                      <div className="flex items-baseline gap-1">
                        <span
                          className={`font-mono text-4xl font-bold ${
                            service.featured
                              ? "text-accent-gold"
                              : "text-text-primary"
                          }`}
                        >
                          {plan.price}
                        </span>
                        <span className="text-sm text-text-muted">
                          {plan.priceNote}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="mt-3 text-sm leading-relaxed text-text-muted">
                        {plan.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  {/* Feature list */}
                  <AnimatePresence mode="wait">
                    <motion.ul
                      key={`${service.id}-features-${mode}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2, delay: 0.05 }}
                      className="mt-6 flex-1 space-y-3"
                    >
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-emerald" />
                          <span className="text-text-primary">{feature}</span>
                        </li>
                      ))}
                    </motion.ul>
                  </AnimatePresence>

                  {/* Note */}
                  <p className="mt-4 text-xs text-text-dim">{plan.note}</p>

                  {/* CTA */}
                  <div className="mt-6">
                    <GlowButton
                      variant={service.featured ? "gold" : "emerald"}
                      size="md"
                      href="/contact"
                      className="w-full"
                    >
                      {plan.cta}
                    </GlowButton>
                  </div>
                </GlassCard>
              </AnimatedReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
