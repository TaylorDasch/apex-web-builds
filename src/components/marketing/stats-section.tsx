import { stats } from "@/lib/constants";
import { StatCard } from "@/components/shared/stat-card";
import { AnimatedReveal } from "@/components/shared/animated-reveal";

export function StatsSection() {
  return (
    <section className="border-y border-border-subtle bg-glass-bg px-6 py-16 backdrop-blur-xl">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((stat, i) => (
          <AnimatedReveal key={stat.label} delay={i * 0.1}>
            <StatCard
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              decimals={"decimals" in stat ? stat.decimals : 0}
            />
          </AnimatedReveal>
        ))}
      </div>
    </section>
  );
}
