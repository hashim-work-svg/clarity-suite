import { ClarityMark } from "@/components/chronicle/logo"

/**
 * Clarity Suite's product identity in one place. Every surface (sidebar
 * workspace switcher, landing header and footer, auth pages, error pages)
 * reads the name, mark and tagline from here.
 */
export const BRAND = {
  name: "Clarity Suite",
  tagline: "All-in-one SaaS platform and customer workspace",
  mark: ClarityMark,
  credits: {
    show: false,
    by: "ShadcnStore",
    href: "https://github.com/shadcnstore/shadcn-dashboard-landing-template",
  },
}
