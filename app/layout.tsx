import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DAVIDGYM - Dein persönlicher Trainingsbegleiter',
  description: 'Fortgeschrittenes Fitnesstraining mit 350+ Übungen, personalisierten Plänen und smarten Pausen-Timern',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className="bg-bg-light text-text-primary font-sans">
        {children}
      </body>
    </html>
  )
}
