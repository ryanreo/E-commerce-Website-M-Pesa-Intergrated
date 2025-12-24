
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(req: Request) {
    try {
        const data = await req.json()
        console.log('M-Pesa Callback:', JSON.stringify(data, null, 2))

        const { Body } = data
        if (!Body || !Body.stkCallback) return NextResponse.json({ error: 'Invalid payload' })

        const { ResultCode, CallbackMetadata } = Body.stkCallback

        if (ResultCode === 0) {
            // Payment Successful
            // Extract metadata like Receipt Number, Amount, etc.
            const meta = CallbackMetadata.Item
            const receipt = meta.find((m: any) => m.Name === 'MpesaReceiptNumber')?.Value
            // const amount = meta.find((m: any) => m.Name === 'Amount')?.Value

            console.log('Payment Success. Receipt:', receipt)

            // TODO: Update order status in Supabase
            // await supabase.from('orders').update({ status: 'paid', mpesa_receipt: receipt }).eq(...)

        } else {
            console.log('Payment Failed/Cancelled')
        }

        return NextResponse.json({ received: true })

    } catch (error) {
        console.error('Callback Error:', error)
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
