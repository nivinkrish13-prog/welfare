import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import TopBar from "@/components/layout/TopBar"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "LRNCPO — Legal Rights & Community Protection",
    template: "%s | LRNCPO"
  },
  description: "Free legal assistance and community welfare programs across Tamil Nadu.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <TopBar />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}