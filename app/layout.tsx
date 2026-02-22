import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FitnessPro - Your Personal Training App',
  description: 'Advanced fitness training with 350+ exercises, personalized plans, and smart rest timers',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-bg-light text-text-primary font-sans">
        {children}
      </body>
    </html>
  )
}
