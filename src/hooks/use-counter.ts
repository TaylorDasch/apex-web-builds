"use client";

import { useEffect, useState } from "react";

interface UseCounterOptions {
  target: number;
  duration?: number;
  decimals?: number;
  enabled?: boolean;
}

export function useCounter({
  target,
  duration = 2000,
  decimals = 0,
  enabled = true,
}: UseCounterOptions) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    const startTime = performance.now();
    const startValue = 0;

    function update(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic for natural deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (target - startValue) * eased;

      setValue(Number(current.toFixed(decimals)));

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }, [target, duration, decimals, enabled]);

  return value;
}
