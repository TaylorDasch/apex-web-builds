"use client";

import { useIntersection } from "@/hooks/use-intersection";
import { useCounter } from "@/hooks/use-counter";

interface StatCardProps {
  value: number;
  suffix?: string;
  label: string;
  decimals?: number;
}

export function StatCard({ value, suffix, label, decimals = 0 }: StatCardProps) {
  const [ref, isInView] = useIntersection({ triggerOnce: true });
  const animatedValue = useCounter({
    target: value,
    duration: 2000,
    decimals,
    enabled: isInView,
  });

  return (
    <div ref={ref} className="text-center">
      <div className="flex items-baseline justify-center">
        <span className="font-mono text-5xl font-medium text-accent-emerald lg:text-6xl">
          {animatedValue}
        </span>
        {suffix && (
          <span className="ml-1 font-mono text-xl text-text-muted lg:text-2xl">
            {suffix}
          </span>
        )}
      </div>
      <p className="mt-2 text-sm text-text-muted">{label}</p>
    </div>
  );
}
