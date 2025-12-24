'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

export default function SuccessPage() {
    const searchParams = useSearchParams()
    const orderId = searchParams.get('orderId')

    return (
        <div className="min-h-screen flex items-center justify-center bg-green-50">
            <div className="bg-white p-12 rounded-lg shadow-lg text-center max-w-lg">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h1 className="text-3xl font-bold mb-4 text-green-800">Payment Initiated!</h1>
                <p className="text-gray-600 mb-6">
                    Check your phone for the M-Pesa STK Push prompt to complete the payment.
                </p>
                <div className="bg-gray-100 p-4 rounded-md mb-8">
                    <p className="text-sm text-gray-500">Order Reference</p>
                    <p className="font-mono font-bold">{orderId}</p>
                </div>
                <Link href="/" className="inline-block bg-black text-white px-8 py-3 rounded-md hover:bg-gray-800">
                    Return to Store
                </Link>
            </div>
        </div>
    )
}
