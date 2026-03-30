'use client'

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'  // Add later?

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Document Processor',
  description: 'Upload, process, review documents',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

