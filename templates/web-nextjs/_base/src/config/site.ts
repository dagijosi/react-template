/**
 * Single source of truth for app branding, copy, and links.
 * Change this file first when adapting a template to your own project.
 */
export const siteConfig = {
  name: "Acme Workspace",
  shortName: "Acme",
  tagline: "Ship cleaner interfaces with a calm, predictable stack.",
  description:
    "One reusable workspace template built for speed, clarity, and effortless customization.",
  footerText: "Built with react-dagis",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_URL ?? "",
  links: {
    features: "#features",
    showcase: "#showcase",
  },
} as const;
