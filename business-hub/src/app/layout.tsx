import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Business Hub — Earn by Training AI',
  description: 'Complete AI-assisted microtasks and earn real rewards. Instant M-Pesa payouts.',
  keywords: 'AI training, microtasks, earn money, M-Pesa, Kenya',
  openGraph: {
    title: 'Business Hub',
    description: 'Earning money by training AI and digital creation systems',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}
