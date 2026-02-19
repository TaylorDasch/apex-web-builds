"use client";

import { useActionState } from "react";
import { useForm } from "react-hook-form";
import { Loader2, CheckCircle } from "lucide-react";
import { submitAuditForm } from "@/app/actions/audit-form";
import type { AuditFormState } from "@/app/actions/audit-form";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimatedReveal } from "@/components/shared/animated-reveal";
import { cn } from "@/lib/utils";

interface FormFields {
  businessName: string;
  name: string;
  phone: string;
  website: string;
}

const inputStyles =
  "w-full rounded-lg border border-border-subtle bg-bg-primary/60 px-4 py-3 text-sm text-text-primary placeholder:text-text-dim outline-none transition-colors duration-200 focus:border-accent-emerald/50 focus:ring-1 focus:ring-accent-emerald/20";

export function CtaSection() {
  const [state, formAction, isPending] = useActionState<
    AuditFormState,
    FormData
  >(submitAuditForm, { success: false, error: null });

  const {
    register,
    formState: { errors },
  } = useForm<FormFields>();

  return (
    <section className="px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-2xl">
        <AnimatedReveal>
          <SectionHeading
            badge="Ready?"
            heading={
              <span className="gradient-text">Stop Losing Leads.</span>
            }
            subheading="Let's fix your site this week. Not next month. This week."
          />
        </AnimatedReveal>

        <AnimatedReveal delay={0.15}>
          <div className="rounded-2xl border border-glass-border bg-glass-bg p-8 backdrop-blur-xl">
            {state.success ? (
              /* Success state */
              <div className="flex flex-col items-center py-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-emerald/10">
                  <CheckCircle className="h-8 w-8 text-accent-emerald" />
                </div>
                <h3 className="mt-4 text-xl font-bold">
                  We&rsquo;ll be in touch within 24 hours.
                </h3>
                <p className="mt-2 text-sm text-text-muted">
                  Check your phone — we move fast.
                </p>
              </div>
            ) : (
              /* Form */
              <form action={formAction} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <input
                      {...register("businessName", { required: true })}
                      name="businessName"
                      placeholder="Business Name *"
                      className={cn(
                        inputStyles,
                        errors.businessName && "border-red-500/50"
                      )}
                    />
                  </div>
                  <div>
                    <input
                      {...register("name", { required: true })}
                      name="name"
                      placeholder="Your Name *"
                      className={cn(
                        inputStyles,
                        errors.name && "border-red-500/50"
                      )}
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <input
                      {...register("phone", { required: true })}
                      name="phone"
                      type="tel"
                      placeholder="Phone Number *"
                      className={cn(
                        inputStyles,
                        errors.phone && "border-red-500/50"
                      )}
                    />
                  </div>
                  <div>
                    <input
                      {...register("website")}
                      name="website"
                      type="url"
                      placeholder="Current Website (optional)"
                      className={inputStyles}
                    />
                  </div>
                </div>

                {/* Error message */}
                {state.error && (
                  <p className="text-sm text-red-400">{state.error}</p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isPending}
                  className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-accent-gold px-8 py-3.5 font-semibold text-bg-primary shadow-glow-gold transition-all duration-300 hover:scale-[1.02] hover:shadow-glow-gold-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Get My Free Audit"
                  )}
                </button>

                <p className="text-center text-xs text-text-dim">
                  No spam. No retainer. Just a free report showing what&rsquo;s
                  costing you leads.
                </p>
              </form>
            )}
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
