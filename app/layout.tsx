import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Response Schema Validator — Validate API responses match documentation',
  description: 'Continuously monitors API endpoints to ensure responses match OpenAPI specs, alerts on schema drift or breaking changes.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="401111b8-5a74-4680-805f-9e5a6d844f62"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
