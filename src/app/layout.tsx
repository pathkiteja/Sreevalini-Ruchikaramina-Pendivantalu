import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/contexts/CartContext'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CartSection from '@/components/cart/CartSection'
import PageTransitionProvider from '@/components/providers/PageTransitionProvider'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Shreevalini - Traditional Indian Sweets & Savories',
  description: 'Premium quality traditional Indian sweets, savories, pickles, and more. Made with love and authentic recipes passed down through generations.',
  keywords: 'Indian sweets, traditional sweets, savories, pickles, Shreevalini, authentic Indian food',
  authors: [{ name: 'Shreevalini' }],
  openGraph: {
    title: 'Shreevalini - Traditional Indian Sweets & Savories',
    description: 'Premium quality traditional Indian sweets, savories, pickles, and more.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col">
        <CartProvider>
          <PageTransitionProvider>
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
            <CartSection />
          </PageTransitionProvider>
        </CartProvider>
      </body>
    </html>
  )
}