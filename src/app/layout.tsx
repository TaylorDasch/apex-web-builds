import type { Metadata } from "next";
import { Sora, DM_Sans, JetBrains_Mono } from "next/font/google";
import { generateOrganizationSchema } from "@/lib/seo";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Apex Web Builds — Websites That Work as Hard as You Do",
    template: "%s | Apex Web Builds",
  },
  description:
    "Premium web design for local service businesses. Lightning-fast sites that generate leads on autopilot. Based in Temple, TX.",
  metadataBase: new URL("https://apexwebbuilds.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://apexwebbuilds.com",
    siteName: "Apex Web Builds",
    title: "Apex Web Builds — Websites That Work as Hard as You Do",
    description:
      "Premium web design for local service businesses. Lightning-fast sites that generate leads on autopilot.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Apex Web Builds",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex Web Builds",
    description:
      "Premium web design for local service businesses. Lightning-fast sites that generate leads on autopilot.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = generateOrganizationSchema();

  return (
    <html
      lang="en"
      className={`${sora.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="theme-color" content="#080c08" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body
        className="noise-overlay min-h-screen bg-bg-primary text-text-primary antialiased"
        style={{ backgroundImage: "var(--gradient-mesh)" }}
      >
        {children}
      </body>
    </html>
  );
}
