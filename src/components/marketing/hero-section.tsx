"use client";

import { motion } from "framer-motion";
import { ChevronDown, Phone } from "lucide-react";
import { GlowButton } from "@/components/shared/glow-button";

const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: `${(i * 17 + 7) % 100}%`,
  y: `${(i * 23 + 13) % 100}%`,
  size: 1.5 + (i % 3),
  duration: 12 + (i % 8) * 2,
  delay: (i % 6) * 1.5,
}));

function stagger(delay: number) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  };
}

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* === Background layers === */}

      {/* Gradient mesh */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 20% 50%, rgba(16, 185, 129, 0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(201, 168, 76, 0.05) 0%, transparent 50%)",
        }}
      />

      {/* Animated emerald blob */}
      <motion.div
        className="pointer-events-none absolute left-1/4 top-1/3 h-[500px] w-[500px] rounded-full opacity-100"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.07) 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Gold blob */}
      <motion.div
        className="pointer-events-none absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(201, 168, 76, 0.04) 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Dot grid pattern */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255, 255, 255, 0.02) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* Floating particles */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="pointer-events-none absolute rounded-full bg-accent-emerald/20"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}

      {/* === Content === */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* Badge pill */}
        <motion.div {...stagger(0)} className="mb-8 inline-block">
          <span className="inline-flex items-center rounded-full border border-border-subtle bg-glass-bg px-4 py-1.5 text-xs font-medium tracking-wide text-text-muted backdrop-blur-sm">
            AI-Powered Web Design
          </span>
        </motion.div>

        {/* Headline */}
        <h1>
          <motion.span
            {...stagger(0.2)}
            className="block text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            We Build Sites That
          </motion.span>
          <motion.span
            {...stagger(0.4)}
            className="mt-2 block text-4xl font-extrabold leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl"
            style={{
              letterSpacing: "-0.04em",
              background: "linear-gradient(to right, #10b981, #c9a84c)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 60px rgba(16, 185, 129, 0.15))",
            }}
          >
            Print Money.
          </motion.span>
        </h1>

        {/* Subheadline */}
        <motion.p
          {...stagger(0.6)}
          className="mx-auto mt-6 max-w-2xl text-lg text-text-muted md:text-xl"
        >
          Lightning-fast websites for service businesses that actually generate
          leads. Not just pretty pages&nbsp;&mdash; revenue machines.
        </motion.p>

        {/* CTA row */}
        <motion.div
          {...stagger(0.8)}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <GlowButton variant="emerald" size="lg" href="/contact">
            Get Your Free Site Audit &rarr;
          </GlowButton>
          <GlowButton variant="ghost" size="lg" href="/work">
            See Our Work
          </GlowButton>
        </motion.div>

        {/* Phone CTA */}
        <motion.div {...stagger(0.9)} className="mt-6">
          <a
            href="tel:+12547184249"
            className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors duration-200 hover:text-accent-emerald"
          >
            <Phone className="h-3.5 w-3.5" />
            Questions? Call{" "}
            <span className="font-semibold text-text-primary">
              (254) 718-4249
            </span>{" "}
            &mdash; we pick up.
          </a>
        </motion.div>

        {/* Trust bar */}
        <motion.p
          {...stagger(1.1)}
          className="mt-8 text-sm text-text-dim"
        >
          <span className="font-mono text-text-muted">98/100</span> PageSpeed
          <span className="mx-2 text-border-hover">&bull;</span>
          <span className="font-mono text-text-muted">0.8s</span> Load Time
          <span className="mx-2 text-border-hover">&bull;</span>
          <span className="font-mono text-text-muted">47</span> Avg. Monthly
          Leads
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bob">
        <ChevronDown className="h-5 w-5 text-text-dim" />
      </div>
    </section>
  );
}
