import { processSteps } from "@/lib/constants";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimatedReveal } from "@/components/shared/animated-reveal";

export function ProcessSection() {
  return (
    <section className="px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-5xl">
        <AnimatedReveal>
          <SectionHeading
            badge="How It Works"
            heading="Three Steps. That's It."
          />
        </AnimatedReveal>

        {/* Desktop: horizontal flow */}
        <div className="hidden md:block">
          <div className="relative grid grid-cols-3 gap-8">
            {/* Connecting line */}
            <div className="absolute left-[16.67%] right-[16.67%] top-8 h-px bg-gradient-to-r from-accent-emerald/40 via-accent-emerald/20 to-accent-emerald/40" />

            {processSteps.map((step, i) => (
              <AnimatedReveal key={step.step} delay={i * 0.2}>
                <div className="relative text-center">
                  {/* Number circle */}
                  <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-accent-emerald/20 bg-bg-primary">
                    <span
                      className="font-mono text-2xl font-bold"
                      style={{
                        background:
                          "linear-gradient(135deg, #10b981, #34d399)",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {step.step}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {step.description}
                  </p>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>

        {/* Mobile: vertical stack with connecting line */}
        <div className="md:hidden">
          <div className="relative pl-12">
            {/* Vertical connecting line */}
            <div className="absolute bottom-0 left-[1.9rem] top-0 w-px bg-gradient-to-b from-accent-emerald/40 via-accent-emerald/20 to-accent-emerald/40" />

            <div className="space-y-12">
              {processSteps.map((step, i) => (
                <AnimatedReveal key={step.step} delay={i * 0.15}>
                  <div className="relative">
                    {/* Number circle */}
                    <div className="absolute -left-12 flex h-10 w-10 items-center justify-center rounded-full border border-accent-emerald/20 bg-bg-primary">
                      <span
                        className="font-mono text-lg font-bold"
                        style={{
                          background:
                            "linear-gradient(135deg, #10b981, #34d399)",
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                      >
                        {step.step}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-text-muted">
                      {step.description}
                    </p>
                  </div>
                </AnimatedReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
