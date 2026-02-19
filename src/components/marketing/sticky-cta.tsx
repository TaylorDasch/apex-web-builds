"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone } from "lucide-react";
import { GlowButton } from "@/components/shared/glow-button";

export function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      // Show after scrolling past ~1 viewport height
      setVisible(window.scrollY > window.innerHeight * 0.8);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-border-subtle bg-bg-primary/80 backdrop-blur-xl md:hidden"
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <a
              href="tel:+12547184249"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-subtle text-text-muted transition-colors hover:text-accent-emerald"
              aria-label="Call us"
            >
              <Phone className="h-4 w-4" />
            </a>
            <GlowButton
              variant="emerald"
              size="md"
              href="/contact"
              className="flex-1"
            >
              Get Free Audit
            </GlowButton>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
