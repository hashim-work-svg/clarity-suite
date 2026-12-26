import type { Metadata } from "next"

import { LandingPage } from "@/features/landing/landing-page"

export const metadata: Metadata = {
  title: "Clarity Suite — All-in-One SaaS Product Site & Workspace",
  description: "Run your subscription business, customer operations, and team workflows from one unified workspace with Clarity Suite.",
}

export default function Page() {
  return <LandingPage />
}
