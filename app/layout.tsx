import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/navbar'
import Sidebar from '@/components/sidebar'

const inter = Inter({ subsets: ['latin'], variable: '--font-geist-sans' })
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' })

export const metadata: Metadata = {
  title: 'Personal Hub Dashboard',
  description: 'Personal hub for expense, vehicle, and sports tracking',
}

// Sidebar & Main Layout
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-surface text-on-surface">
        <div className="flex h-screen overflow-hidden">
          {/* Sidebar - Hidden on mobile, fixed on desktop */}
          <div className="hidden lg:flex flex-shrink-0">
             <Sidebar />
          </div>
          
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            <Navbar />
            <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
              <div className="max-w-6xl mx-auto w-full">
                {children}
              </div>
            </main>
          </div>
        </div>
      </body>
    </html>
  )
}
