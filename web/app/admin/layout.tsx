'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const router = useRouter()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession()
            if (!session) {
                router.push('/login')
            } else {
                setLoading(false)
            }
        }
        checkUser()
    }, [router])

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading Admin Panel...</div>
    }

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-black text-white shrink-0">
                <div className="p-6">
                    <h2 className="text-xl font-bold">Admin Panel</h2>
                </div>
                <nav className="flex flex-col px-4 gap-2">
                    <Link href="/admin" className="p-3 rounded hover:bg-gray-800 transition-colors">
                        Dashboard
                    </Link>
                    <Link href="/admin/products" className="p-3 rounded hover:bg-gray-800 transition-colors">
                        Products
                    </Link>
                    <Link href="/admin/orders" className="p-3 rounded hover:bg-gray-800 transition-colors">
                        Orders
                    </Link>
                    <hr className="border-gray-700 my-2" />
                    <Link href="/" className="p-3 rounded hover:bg-gray-800 transition-colors text-gray-400 text-sm">
                        ← Back to Store
                    </Link>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-auto">
                {children}
            </main>
        </div>
    )
}
