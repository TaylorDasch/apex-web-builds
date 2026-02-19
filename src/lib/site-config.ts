export const siteConfig = {
  name: "Apex Web Builds",
  tagline: "Websites That Work as Hard as You Do",
  description:
    "Premium web design for local service businesses. Lightning-fast sites that generate leads on autopilot. Based in Temple, TX — serving the entire Sun Belt.",
  url: "https://apexwebbuilds.com",
  ogImage: "/og-image.png",
  links: {
    facebook: "https://facebook.com/apexwebbuilds",
    instagram: "https://instagram.com/apexwebbuilds",
    linkedin: "https://linkedin.com/company/apexwebbuilds",
  },
  contact: {
    phone: "(254) 718-4249",
    email: "build@apexwebbuilds.com",
    address: {
      street: "",
      city: "Temple",
      state: "TX",
      zip: "76502",
      country: "US",
    },
  },
  serviceArea: [
    "Temple",
    "Belton",
    "Killeen",
    "Harker Heights",
    "Georgetown",
    "Waco",
  ],
  hours: "Mo-Su 08:00-18:00",
  nav: [
    { label: "Services", href: "/services" },
    { label: "Our Work", href: "/work" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
