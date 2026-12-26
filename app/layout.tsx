import type { Metadata, Viewport } from "next"
import { Hanken_Grotesk, JetBrains_Mono } from "next/font/google"
import { NuqsAdapter } from "nuqs/adapters/next/app"

import "./globals.css"
import { AppDataProvider } from "@/components/data-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toast"
import { TooltipProvider } from "@/components/ui/tooltip"
import { THEME } from "@/config/theme"
import { DemoChromeLazy as DemoChrome } from "@/features/demo/demo-chrome-lazy"
import { CustomizerProvider } from "@/kit/customizer/customizer-provider"
import { CustomizerScript } from "@/kit/customizer/customizer-script"
import { QueryProvider } from "@/kit/data/query-provider"
import { cn } from "@/lib/utils"

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" })
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mono" })

const isDemo = process.env.DEMO_BUILD === "1"

export const metadata: Metadata = {
  title: { default: "Clarity Suite", template: "%s · Clarity Suite" },
  description: "Clarity Suite — All-in-one SaaS product platform and customer operations workspace built with Next.js, React 19, Tailwind CSS v4, and shadcn/ui.",
  robots: isDemo ? { index: false, follow: true } : undefined,
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6f9" },
    { media: "(prefers-color-scheme: dark)", color: "#10141c" },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("antialiased", hanken.variable, mono.variable, "font-sans")}>
      <head>
        <CustomizerScript theme={THEME} />
      </head>
      <body>
        <ThemeProvider defaultTheme="light">
          <NuqsAdapter>
            <QueryProvider>
              <AppDataProvider>
                <CustomizerProvider theme={THEME}>
                  <TooltipProvider>
                    <Toaster>
                      {children}
                      {isDemo && <DemoChrome gtmId={process.env.NEXT_PUBLIC_GTM_ID} />}
                    </Toaster>
                  </TooltipProvider>
                </CustomizerProvider>
              </AppDataProvider>
            </QueryProvider>
          </NuqsAdapter>
        </ThemeProvider>
      </body>
    </html>
  )
}
