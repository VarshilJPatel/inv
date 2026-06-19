import { Geist, Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"
import { QueryProvider } from "@/providers/query-provider"
import { Toaster } from "@/components/ui/sonner"
import { DynamicBreadcrumbs } from "@/components/breadcrumbs" // 1. Import breadcrumbs

export const dynamic = "force-dynamic"
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "dark antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body>
        <QueryProvider>
          <div className="w-full p-4 pb-0">
            <DynamicBreadcrumbs />
          </div>
          <main>{children}</main>
          <Toaster />
        </QueryProvider>
      </body>
    </html>
  )
}
