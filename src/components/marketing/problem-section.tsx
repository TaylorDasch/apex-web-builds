import { Gauge, SearchX, Smartphone } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { GlassCard } from "@/components/shared/glass-card";
import { AnimatedReveal } from "@/components/shared/animated-reveal";

const painPoints = [
  {
    icon: Gauge,
    headline: "Slow Load = Lost Leads",
    body: "53% of visitors leave if your site takes more than 3 seconds. Most local business sites load in 8+.",
  },
  {
    icon: SearchX,
    headline: "Invisible on Google",
    body: "If you\u2019re not on Page 1, you don\u2019t exist. Your competitors are taking your calls right now.",
  },
  {
    icon: Smartphone,
    headline: "Built for 2015",
    body: "60% of your customers search on mobile. If your site isn\u2019t mobile-first, you\u2019re turning away money.",
  },
] as const;

export function ProblemSection() {
  return (
    <section className="px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <AnimatedReveal>
          <SectionHeading
            badge="The Hard Truth"
            heading="Your Website Is Costing You Money."
          />
        </AnimatedReveal>

        <div className="grid gap-6 md:grid-cols-2">
          {painPoints.map((item, i) => (
            <AnimatedReveal
              key={item.headline}
              delay={i * 0.15}
              className={
                i === 2 ? "md:col-span-2 md:mx-auto md:max-w-lg" : ""
              }
            >
              <GlassCard spotlight className="h-full">
                <item.icon className="mb-4 h-8 w-8 text-accent-emerald" />
                <h3 className="mb-2 text-xl font-bold">{item.headline}</h3>
                <p className="text-sm leading-relaxed text-text-muted">
                  {item.body}
                </p>
              </GlassCard>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
