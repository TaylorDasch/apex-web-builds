"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-primary"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-center gap-4"
          >
            {/* Logo mark */}
            <motion.div
              className="h-12 w-12 rounded-xl"
              style={{
                background: "linear-gradient(135deg, #10b981, #c9a84c)",
              }}
              animate={{ rotate: [0, 90] }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
            {/* Brand name */}
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="text-lg font-bold tracking-tight text-text-primary"
            >
              Apex Web Builds
            </motion.span>
            {/* Loading bar */}
            <div className="h-0.5 w-32 overflow-hidden rounded-full bg-border-subtle">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: "linear-gradient(to right, #10b981, #c9a84c)",
                }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
