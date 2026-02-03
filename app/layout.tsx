import React from "react"
import type { Metadata } from 'next'
import { Comic_Neue } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const comicNeue = Comic_Neue({ 
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "700"]
});

export const metadata: Metadata = {
  title: 'Уголок Рефлексии',
  description: 'Интерактивное приложение для рефлексии в классе',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body className={`${comicNeue.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
