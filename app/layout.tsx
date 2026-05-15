import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BreadNb — Cebu Hospitality Supply',
  description: 'Premium hospitality supplies sourced locally in Cebu. Bedding, tableware, amenities and more for hotels, resorts and restaurants.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
