import {
  X,
  Check,
  Snail,
  Zap,
  EyeOff,
  Search,
  MonitorSmartphone,
  Smartphone,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimatedReveal } from "@/components/shared/animated-reveal";

const comparisons = [
  {
    label: "Load Speed",
    bad: { text: "8+ seconds", icon: Snail },
    good: { text: "Under 1 second", icon: Zap },
  },
  {
    label: "Google Visibility",
    bad: { text: "Page 3+, invisible", icon: EyeOff },
    good: { text: "Page 1, found fast", icon: Search },
  },
  {
    label: "Mobile Experience",
    bad: { text: "Broken on phones", icon: MonitorSmartphone },
    good: { text: "Mobile-first design", icon: Smartphone },
  },
  {
    label: "Lead Generation",
    bad: { text: "Zero tracking", icon: X },
    good: { text: "47 leads/mo avg", icon: Check },
  },
  {
    label: "Updates & Maintenance",
    bad: { text: "DIY or pay by the hour", icon: X },
    good: { text: "Included monthly", icon: Check },
  },
];

export function ComparisonSection() {
  return (
    <section className="px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-4xl">
        <AnimatedReveal>
          <SectionHeading
            badge="The Difference"
            heading={
              <>
                Your Current Site vs.{" "}
                <span className="gradient-text">An Apex Site</span>
              </>
            }
          />
        </AnimatedReveal>

        <AnimatedReveal delay={0.15}>
          <div className="overflow-hidden rounded-2xl border border-border-subtle">
            {/* Header row */}
            <div className="grid grid-cols-3 border-b border-border-subtle bg-glass-bg/30 text-xs font-semibold uppercase tracking-wider">
              <div className="px-6 py-4 text-text-dim" />
              <div className="border-x border-border-subtle px-6 py-4 text-center text-red-400/70">
                Typical Site
              </div>
              <div className="px-6 py-4 text-center text-accent-emerald">
                Apex Build
              </div>
            </div>

            {/* Comparison rows */}
            {comparisons.map((row, i) => (
              <div
                key={row.label}
                className={`grid grid-cols-3 ${
                  i < comparisons.length - 1
                    ? "border-b border-border-subtle"
                    : ""
                }`}
              >
                <div className="flex items-center px-6 py-4 text-sm font-medium text-text-primary">
                  {row.label}
                </div>
                <div className="flex items-center justify-center gap-2 border-x border-border-subtle bg-red-950/5 px-4 py-4 text-center text-sm text-text-muted">
                  <row.bad.icon className="hidden h-4 w-4 shrink-0 text-red-400/50 sm:block" />
                  <span>{row.bad.text}</span>
                </div>
                <div className="flex items-center justify-center gap-2 bg-accent-emerald/[0.03] px-4 py-4 text-center text-sm font-medium text-text-primary">
                  <row.good.icon className="hidden h-4 w-4 shrink-0 text-accent-emerald sm:block" />
                  <span>{row.good.text}</span>
                </div>
              </div>
            ))}
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
