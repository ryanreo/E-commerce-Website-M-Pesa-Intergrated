'use client'

import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import Image from 'next/image'

export default function CartPage() {
    const { items, removeItem, cartTotal } = useCart()

    if (items.length === 0) {
        return (
            <div className="container py-20 text-center">
                <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
                <Link href="/" className="text-blue-600 underline">Continue Shopping</Link>
            </div>
        )
    }

    return (
        <div className="container py-12">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    {items.map(item => (
                        <div key={item.id} className="flex gap-4 border p-4 rounded-lg items-center">
                            <div className="w-24 h-24 bg-gray-100 relative rounded-md overflow-hidden">
                                {item.image_url && (
                                    <Image
                                        src={item.image_url}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                    />
                                )}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold">{item.name}</h3>
                                <p className="text-gray-500">KSh {item.price.toLocaleString()}</p>
                                <div className="flex items-center gap-4 mt-2">
                                    <span className="text-sm">Qty: {item.quantity}</span>
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="text-red-500 text-sm hover:underline"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                            <div className="text-right font-bold">
                                KSh {(item.price * item.quantity).toLocaleString()}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="bg-gray-50 p-6 rounded-lg h-fit">
                    <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                    <div className="flex justify-between mb-2">
                        <span>Subtotal</span>
                        <span>KSh {cartTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between mb-4 font-bold text-lg border-t pt-2">
                        <span>Total</span>
                        <span>KSh {cartTotal.toLocaleString()}</span>
                    </div>
                    <Link
                        href="/checkout"
                        className="block w-full bg-green-600 text-white text-center py-3 rounded-md hover:bg-green-700 font-bold"
                    >
                        Proceed to Checkout (M-Pesa)
                    </Link>
                </div>
            </div>
        </div>
    )
}
