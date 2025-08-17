import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'RK Cake Shop - Fresh, Delicious Cakes Delivered',
  description: 'Order fresh, high-quality cakes for special occasions and everyday treats. Customize your cake and enjoy doorstep delivery from RK Cake Shop.',
  keywords: 'cake shop, custom cakes, birthday cakes, wedding cakes, cake delivery, fresh cakes',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
          {children}
        </div>
      </body>
    </html>
  )
}
