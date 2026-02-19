"use client";

import { motion } from "framer-motion";
import { useIntersection } from "@/hooks/use-intersection";

interface AnimatedRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right";
  className?: string;
}

const directionOffset = {
  up: { x: 0, y: 20 },
  left: { x: -20, y: 0 },
  right: { x: 20, y: 0 },
} as const;

export function AnimatedReveal({
  children,
  delay = 0,
  direction = "up",
  className,
}: AnimatedRevealProps) {
  const [ref, isInView] = useIntersection({ triggerOnce: true });
  const offset = directionOffset[direction];

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, x: offset.x, y: offset.y }}
        animate={
          isInView
            ? { opacity: 1, x: 0, y: 0 }
            : { opacity: 0, x: offset.x, y: offset.y }
        }
        transition={{ duration: 0.6, delay, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
