import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'RK Cake Shop - Fresh, High-Quality Cakes Delivered',
  description: 'Order delicious, fresh cakes for any occasion. Custom designs, fast delivery, and exceptional taste. Perfect for birthdays, weddings, and special events.',
  keywords: 'cake shop, birthday cakes, wedding cakes, custom cakes, cake delivery, fresh cakes, bakery',
  authors: [{ name: 'RK Cake Shop' }],
  openGraph: {
    title: 'RK Cake Shop - Fresh, High-Quality Cakes Delivered',
    description: 'Order delicious, fresh cakes for any occasion. Custom designs, fast delivery, and exceptional taste.',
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
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}