'use client'

import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import { useRouter } from 'next/navigation'

export default function CheckoutPage() {
    const { items, cartTotal, clearCart } = useCart()
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [phone, setPhone] = useState('')
    const [name, setName] = useState('')

    if (items.length === 0) {
        if (typeof window !== 'undefined') router.push('/')
        return null
    }

    const handlePayment = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            // 1. Create Order in DB (via API to keep logic secure) or directly here if relying on RLS
            // For M-Pesa specific flow:
            const response = await fetch('/api/mpesa/stkpush', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    phone,
                    amount: Math.ceil(cartTotal), // M-Pesa accepts integers
                    items: items,
                    customerName: name
                })
            })

            const data = await response.json()

            if (!response.ok) throw new Error(data.error || 'Payment initiation failed')

            alert('M-Pesa STK Push sent! Please enter your PIN on your phone.')
            clearCart()
            router.push('/success?orderId=' + data.orderId)

        } catch (error: any) {
            alert(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="container py-12 max-w-md mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-center">Checkout</h1>

            <div className="bg-white p-6 rounded-lg shadow-md border">
                <div className="mb-6">
                    <p className="text-gray-500">Total to Pay</p>
                    <p className="text-4xl font-bold text-black">KSh {cartTotal.toLocaleString()}</p>
                </div>

                <form onSubmit={handlePayment} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Full Name</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full p-2 border rounded-md"
                            placeholder="John Doe"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">M-Pesa Phone Number</label>
                        <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full p-2 border rounded-md"
                            placeholder="254712345678"
                        />
                        <p className="text-xs text-gray-500 mt-1">Format: 2547...</p>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700 font-bold disabled:opacity-50"
                    >
                        {loading ? 'Processing...' : `Pay KSh ${cartTotal}`}
                    </button>
                </form>
            </div>
        </div>
    )
}
