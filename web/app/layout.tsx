import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600', '700']
})

export const metadata: Metadata = {
    title: 'Luxury E-Commerce',
    description: 'Premium shopping experience integrated with M-Pesa',
}

import { CartProvider } from '@/context/CartContext'

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className={poppins.className}>
                <CartProvider>
                    {children}
                </CartProvider>
            </body>
        </html>
    )
}
