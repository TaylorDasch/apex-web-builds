"use client";

import { useRef } from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  spotlight?: boolean;
  featured?: boolean;
}

export function GlassCard({
  children,
  className,
  spotlight = false,
  featured = false,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlightBg = useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, rgba(16, 185, 129, 0.06), transparent 80%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!spotlight || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "relative overflow-hidden rounded-2xl border bg-glass-bg p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-border-hover",
        featured
          ? "border-accent-gold/20 shadow-glow-gold"
          : "border-glass-border",
        className
      )}
    >
      {/* Spotlight overlay */}
      {spotlight && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-0 rounded-2xl"
          style={{ background: spotlightBg }}
        />
      )}

      {/* Featured badge */}
      {featured && (
        <div className="absolute right-4 top-4 z-10 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-bg-primary"
          style={{ background: "linear-gradient(135deg, #c9a84c, #e8d48b)" }}
        >
          Most Popular
        </div>
      )}

      {/* Content */}
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}
