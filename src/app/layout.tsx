import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Link from 'next/link'
import './globals.css'
import ChatWidget from '@/components/ChatWidget'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AI Knowledge Base - Next.js Documentation',
  description: 'Learn Next.js with AI-powered search and comprehensive documentation',
  keywords: ['Next.js', 'React', 'Documentation', 'AI', 'Tutorial'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="antialiased bg-gray-50 text-gray-900" suppressHydrationWarning>
        <div className="min-h-screen">
          <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <h1 className="text-2xl font-bold text-blue-600">
                    Next.js Knowledge Base
                  </h1>
                </div>
                <nav className="hidden md:flex space-x-6">
                  <Link href="/" className="text-gray-700 hover:text-blue-600 transition">
                    Home
                  </Link>
                  <Link href="/docs" className="text-gray-700 hover:text-blue-600 transition">
                    Documentation
                  </Link>
                </nav>
              </div>
            </div>
          </header>
          
          <main>{children}</main>
          
          <footer className="bg-white border-t border-gray-200 mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="text-center text-gray-600">
                <p>&copy; 2025 AI Knowledge Base. Built with Next.js 15 & React 19.</p>
                <p className="mt-2 text-sm">
                  Powered by Vercel AI SDK and PostgreSQL with pgvector
                </p>
              </div>
            </div>
          </footer>
        </div>
        
        {/* AI Chat Widget */}
        <ChatWidget />
      </body>
    </html>
  )
}
