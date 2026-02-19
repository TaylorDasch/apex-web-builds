"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqs } from "@/lib/constants";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimatedReveal } from "@/components/shared/animated-reveal";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <AnimatedReveal>
          <SectionHeading
            badge="FAQ"
            heading={
              <>
                Got Questions?{" "}
                <span className="gradient-text">Good.</span>
              </>
            }
            subheading="Here are the ones we hear most. If yours isn't here, just call us."
          />
        </AnimatedReveal>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;

            return (
              <AnimatedReveal key={faq.question} delay={i * 0.08}>
                <div className="rounded-xl border border-border-subtle bg-glass-bg/50 backdrop-blur-sm transition-colors duration-200 hover:border-border-hover">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-sm font-semibold text-text-primary sm:text-base">
                      {faq.question}
                    </span>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border-subtle">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5 text-accent-emerald" />
                      ) : (
                        <Plus className="h-3.5 w-3.5 text-text-muted" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-border-subtle px-6 pb-5 pt-4">
                          <p className="text-sm leading-relaxed text-text-muted">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AnimatedReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
