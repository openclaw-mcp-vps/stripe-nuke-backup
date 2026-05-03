import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Nuke Backup — Automated Payment Processor Failover',
  description: 'Automated failover system that switches to backup payment processors when your primary gets suspended. Never lose revenue from a Stripe ban again.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5db35120-223d-4f84-9cdb-8a1cc70d6a97"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
