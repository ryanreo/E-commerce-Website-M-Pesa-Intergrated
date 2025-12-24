'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ProductCard from '@/components/ProductCard'

export default function Home() {
    const [products, setProducts] = useState<any[]>([
        {
            id: "mock-1",
            name: "Luxury Watch",
            price: 15000,
            image_url: null
        },
        {
            id: "mock-2",
            name: "Designer Bag",
            price: 25000,
            image_url: null
        },
        {
            id: "mock-3",
            name: "Premium Sunglasses",
            price: 5000,
            image_url: null
        },
        {
            id: "mock-4",
            name: "Leather Wallet",
            price: 3500,
            image_url: null
        }
    ])
    const { addItem, items } = useCart()

    useEffect(() => {
        const fetchProducts = async () => {
            const { data } = await supabase.from('products').select('*')
            if (data && data.length > 0) setProducts(data)
        }
        fetchProducts()
    }, [])

    return (
        <main className="min-h-screen bg-secondary pb-20 font-sans">
            <Header />

            <Hero />

            <section className="py-12 container">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-bold text-foreground">Featured Collection</h3>
                    <Link href="/shop" className="text-primary font-medium hover:underline">View All</Link>
                </div>

                {products.length === 0 ? (
                    <div className="text-center py-10 text-gray-400">Loading products...</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} onAdd={addItem} />
                        ))}
                    </div>
                )}
            </section>

            {/* Footer Mockup */}
            <footer className="bg-white py-12 border-t mt-12">
                <div className="container grid md:grid-cols-4 gap-8 text-sm text-gray-500">
                    <div>
                        <h4 className="font-bold text-foreground mb-4">About Us</h4>
                        <p>Premium e-commerce experience for discerning customers.</p>
                    </div>
                    <div>
                        <h4 className="font-bold text-foreground mb-4">Shop</h4>
                        <ul className="space-y-2">
                            <li>New Arrivals</li>
                            <li>Best Sellers</li>
                            <li>Sale</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-foreground mb-4">Support</h4>
                        <ul className="space-y-2">
                            <li>Contact Us</li>
                            <li>Shipping Policy</li>
                            <li>Returns</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-foreground mb-4">Newsletter</h4>
                        <input type="email" placeholder="Your email" className="w-full p-2 border rounded-md mb-2" />
                        <button className="w-full bg-primary text-white py-2 rounded-md font-bold">Subscribe</button>
                    </div>
                </div>
            </footer>
        </main>
    )
}

