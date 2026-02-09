import React from "react"
import type { Metadata } from 'next'
import { DM_Sans, DM_Serif_Display } from 'next/font/google'

import './globals.css'

const _dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const _dmSerif = DM_Serif_Display({ weight: '400', subsets: ['latin'], variable: '--font-dm-serif' })

export const metadata: Metadata = {
  title: 'Lai Anh Tuan | Hospitality Professional',
  description: 'Portfolio of Lai Anh Tuan - Aspiring Hospitality Expert with hands-on experience in hotel reception and strong language proficiency.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${_dmSans.variable} ${_dmSerif.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
