export const services = [
  {
    id: "starter",
    tier: "Starter",
    featured: false,
    upfront: {
      name: "Quick Build",
      price: "$75",
      priceNote: "one-time",
      description:
        "A clean, professional website customized to your brand. Delivered in 24 hours so you can start getting calls fast.",
      features: [
        "Custom branded design",
        "Mobile-responsive layout",
        "Contact form integration",
        "Basic SEO setup",
        "24-hour delivery",
      ],
      cta: "Get Started",
      note: "Add hosting for $20/mo after build",
    },
    monthly: {
      name: "Starter Plan",
      price: "$20",
      priceNote: "/month",
      description:
        "Get your custom site built and hosted for one low monthly payment. We host it while you pay it off — then decide if you want to keep going.",
      features: [
        "Custom branded design",
        "Mobile-responsive layout",
        "Hosting & SSL included",
        "Contact form integration",
        "Basic SEO setup",
      ],
      cta: "Start for $20/mo",
      note: "No long-term contract — stay as long as you want",
    },
  },
  {
    id: "professional",
    tier: "Professional",
    featured: false,
    upfront: {
      name: "Full Build",
      price: "$300",
      priceNote: "one-time",
      description:
        "A fully built, multi-page website customized to your brand with SEO optimization and AI-powered features baked in.",
      features: [
        "Multi-page custom website",
        "Full SEO optimization",
        "AI-powered features",
        "Lead capture & tracking",
        "Google Business integration",
      ],
      cta: "Build My Site",
      note: "Add hosting & updates for $50/mo after build",
    },
    monthly: {
      name: "Growth Plan",
      price: "$50",
      priceNote: "/month",
      description:
        "Full website with SEO and AI features, built and hosted for a flat monthly rate. Pay it off over time with hosting included.",
      features: [
        "Multi-page custom website",
        "Full SEO optimization",
        "AI-powered features",
        "Hosting, updates & maintenance",
        "Lead capture & tracking",
      ],
      cta: "Start for $50/mo",
      note: "No long-term contract — stay as long as you want",
    },
  },
  {
    id: "ultimate",
    tier: "Ultimate",
    featured: true,
    upfront: {
      name: "Premium Build",
      price: "$700",
      priceNote: "one-time",
      description:
        "A premium, fully interactive website with custom animations, advanced AI integration, and everything optimized for maximum conversions.",
      features: [
        "Premium interactive design",
        "Advanced AI integration",
        "Custom animations & effects",
        "Full SEO & AI discovery optimization",
        "Priority support & strategy calls",
      ],
      cta: "Go Premium",
      note: "Add hosting & priority support for $100/mo after build",
    },
    monthly: {
      name: "Premium Plan",
      price: "$100",
      priceNote: "/month",
      description:
        "The full premium experience — interactive site, AI, custom animations, priority support. Built and hosted with a one-time $200 setup fee.",
      features: [
        "Premium interactive design",
        "Advanced AI integration",
        "Hosting & priority support",
        "Full SEO & AI discovery optimization",
        "Monthly strategy & optimization",
      ],
      cta: "Start for $100/mo",
      note: "$200 one-time setup fee",
    },
  },
] as const;

export const stats = [
  { label: "PageSpeed Score", value: 98, suffix: "/100" },
  { label: "Load Time", value: 0.8, suffix: "s", decimals: 1 },
  { label: "Monthly Leads", value: 47, suffix: "/mo" },
  { label: "Client Retention", value: 94, suffix: "%" },
] as const;

export const processSteps = [
  {
    step: 1,
    title: "We Audit",
    description:
      "We analyze your current site, your competitors, and your market. Free.",
  },
  {
    step: 2,
    title: "We Build",
    description:
      "We design and code a lightning-fast site optimized for leads. Delivered in days, not months.",
  },
  {
    step: 3,
    title: "You Grow",
    description:
      "Real phone calls from real customers. We track every lead so you see the ROI.",
  },
] as const;

export const faqs = [
  {
    question: "How fast can you build my website?",
    answer:
      "Our Starter package delivers a complete custom site in 24 hours. Full Build and Premium Build sites typically launch within 5-10 business days depending on scope.",
  },
  {
    question: "What's the difference between the one-time build and the monthly plans?",
    answer:
      "The one-time price gets your site designed and built. The monthly plan covers hosting, maintenance, updates, and ongoing optimization. You can launch with just the build, but the monthly plan keeps everything running and improving.",
  },
  {
    question: "What kind of businesses do you work with?",
    answer:
      "We specialize in local service businesses — tree services, plumbing, concrete, roofing, HVAC, pool services, and similar trades. If your customers find you through Google or word-of-mouth, we can help.",
  },
  {
    question: "Will my site actually generate leads?",
    answer:
      "That's the whole point. Our average client sees 47 leads per month. We build every page around conversion — strategic CTAs, fast load times, mobile-first design, and local SEO baked in.",
  },
  {
    question: "What if I already have a website?",
    answer:
      "Start with our free audit. We'll score your current site on speed, SEO, mobile experience, and conversion potential — then show you exactly where you're losing customers and how to fix it.",
  },
  {
    question: "Can I cancel my monthly plan?",
    answer:
      "The $20/mo and $50/mo plans can be cancelled anytime. The $100/mo Premium plan has a $200 setup fee — after that, you can cancel with 30 days notice. You own your content; we'll help you transition if needed.",
  },
] as const;
