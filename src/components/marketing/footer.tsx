import Link from "next/link";
import { Mail } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { generateProfessionalServiceSchema } from "@/lib/seo";

const quickLinks = [
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Contact", href: "/contact" },
  { label: "Free Audit", href: "/contact" },
];

const socialLinks = [
  { label: "Facebook", href: siteConfig.links.facebook },
  { label: "Instagram", href: siteConfig.links.instagram },
  { label: "LinkedIn", href: siteConfig.links.linkedin },
];

export function Footer() {
  const schema = generateProfessionalServiceSchema();

  return (
    <footer className="border-t border-border-subtle bg-bg-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2.5">
              <div
                className="h-7 w-7 rounded-md"
                style={{
                  background: "linear-gradient(135deg, #10b981, #c9a84c)",
                }}
              />
              <span className="text-lg font-bold tracking-tight text-text-primary">
                {siteConfig.name}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 text-sm text-text-dim">
              Serving businesses across Texas, Florida &amp; the Southeast.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-muted">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-muted transition-colors hover:text-accent-emerald"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & social */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-muted">
              Get in Touch
            </h3>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-accent-emerald"
            >
              <Mail className="h-4 w-4" />
              {siteConfig.contact.email}
            </a>

            <div className="mt-6 flex gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-dim transition-colors hover:text-accent-emerald"
                  aria-label={link.label}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border-subtle">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-text-dim sm:flex-row">
          <p>&copy; 2026 {siteConfig.name}. All rights reserved.</p>
          <p>Built with AI-Powered Precision</p>
        </div>
      </div>
    </footer>
  );
}
