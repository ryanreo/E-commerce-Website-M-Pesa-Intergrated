'use client'

import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
    const { items } = useCart()
    const [search, setSearch] = useState('')

    return (
        <header className="bg-white sticky top-0 z-50 shadow-sm">
            {/* Top Bar (Optional) */}
            <div className="bg-primary text-white text-center text-sm py-2 font-medium">
                Free Delivery on orders over KSh 5,000!
            </div>

            <div className="container py-4">
                <div className="flex items-center justify-between gap-4">

                    {/* 1. Search (Left/Center depending on responsive) */}
                    <div className="flex-1 max-w-sm hidden md:block">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="w-full bg-secondary border-none rounded-full py-3 px-5 text-sm focus:ring-2 focus:ring-primary outline-none"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
                            </button>
                        </div>
                    </div>

                    {/* 2. Logo (Center) */}
                    <Link href="/" className="text-3xl font-bold tracking-tight text-primary">
                        peekaboo<span className="text-foreground">.ke</span>
                    </Link>

                    {/* 3. Actions (Right) */}
                    <div className="flex-1 flex justify-end items-center gap-6">
                        <Link href="/login" className="flex items-center gap-2 hover:text-primary transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                            <span className="hidden sm:inline font-medium">Account</span>
                        </Link>

                        <Link href="/cart" className="flex items-center gap-2 hover:text-primary transition-colors relative">
                            <div className="relative">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
                                {items.length > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-accent-red text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                                        {items.length}
                                    </span>
                                )}
                            </div>
                            <span className="hidden sm:inline font-medium">Cart</span>
                        </Link>
                    </div>
                </div>

                {/* Mobile Search */}
                <div className="mt-4 md:hidden">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="w-full bg-secondary border-none rounded-full py-3 px-5 text-sm focus:ring-2 focus:ring-primary outline-none"
                        />
                    </div>
                </div>
            </div>

            {/* Navigation (Categories) */}
            <nav className="border-t border-b border-gray-100 hidden md:block">
                <div className="container flex justify-center gap-8 py-4 font-medium text-muted">
                    <Link href="#" className="hover:text-primary transition-colors">NEW ARRIVALS</Link>
                    <Link href="#" className="hover:text-primary transition-colors">GIRLS</Link>
                    <Link href="#" className="hover:text-primary transition-colors">BOYS</Link>
                    <Link href="#" className="hover:text-primary transition-colors text-accent-red">SALE</Link>
                </div>
            </nav>
        </header>
    )
}
