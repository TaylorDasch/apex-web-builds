import type { Metadata } from "next";
import { HeroSection } from "@/components/marketing/hero-section";
import { IndustriesMarquee } from "@/components/marketing/industries-marquee";
import { ProblemSection } from "@/components/marketing/problem-section";
import { ComparisonSection } from "@/components/marketing/comparison-section";
import { CredibilitySection } from "@/components/marketing/credibility-section";
import { ServicesSection } from "@/components/marketing/services-section";
import { StatsSection } from "@/components/marketing/stats-section";
import { DemoSection } from "@/components/marketing/demo-section";
import { ProcessSection } from "@/components/marketing/process-section";
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaSection } from "@/components/marketing/cta-section";
import {
  generateProfessionalServiceSchema,
  generateServiceSchema,
  generateWebSiteSchema,
} from "@/lib/seo";
import { services } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Apex Web Builds | Premium Websites for Service Businesses",
  description:
    "Lightning-fast websites that generate real leads for service businesses. 98/100 PageSpeed, 0.8s load times, 47 avg monthly leads. Sites starting at $75 — or $20/mo with hosting included.",
  openGraph: {
    title: "Apex Web Builds | Premium Websites for Service Businesses",
    description:
      "Lightning-fast websites that generate real leads for service businesses. 98/100 PageSpeed, 0.8s load times, 47 avg monthly leads.",
    url: "https://apexwebbuilds.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex Web Builds | Premium Websites for Service Businesses",
    description:
      "Lightning-fast websites that generate real leads for service businesses. Sites starting at $75.",
  },
};

export default function HomePage() {
  const professionalServiceSchema = generateProfessionalServiceSchema();
  const webSiteSchema = generateWebSiteSchema();
  const serviceSchemas = services.map((s) =>
    generateServiceSchema({
      name: s.upfront.name,
      description: s.upfront.description,
      price: s.upfront.price,
    })
  );

  return (
    <main>
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalServiceSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
      {serviceSchemas.map((schema, i) => (
        <script
          key={services[i].id}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <HeroSection />
      <IndustriesMarquee />
      <ProblemSection />
      <ComparisonSection />
      <CredibilitySection />
      <ServicesSection />
      <StatsSection />
      <DemoSection />
      <ProcessSection />
      <FaqSection />
      <CtaSection />
    </main>
  );
}
