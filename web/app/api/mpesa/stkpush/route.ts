
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
    try {
        const { phone, amount, items, customerName } = await req.json()

        console.log('Initiating STK Push for:', phone, amount)

        const passkey = process.env.MPESA_PASSKEY
        if (!passkey?.trim()) {
            return NextResponse.json({ error: 'Payment configuration missing' }, { status: 500 })
        }

        // 1. Generate Access Token
        const auth = Buffer.from(`${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`).toString('base64')

        const tokenRes = await fetch('https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials', {
            headers: {
                'Authorization': `Basic ${auth}`
            }
        })

        const tokenData = await tokenRes.json()
        const accessToken = tokenData.access_token

        if (!accessToken) throw new Error('Failed to get M-Pesa token')

        // 2. Prepare STK Push Payload
        const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, 14)
        const shortcode = "174379" // Sandbox Shortcode

        const password = Buffer.from(shortcode + passkey + timestamp).toString('base64')

        // Format phone: 254...
        // const formattedPhone = phone.replace(/^0/, '254').replace(/^\+/, '') 

        const stkRes = await fetch('https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                BusinessShortCode: shortcode,
                Password: password,
                Timestamp: timestamp,
                TransactionType: "CustomerPayBillOnline",
                Amount: amount,
                PartyA: phone,
                PartyB: shortcode,
                PhoneNumber: phone,
                CallBackURL: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/mpesa-callback`, // Placeholder or Ngrok for local
                AccountReference: "LuxStore",
                TransactionDesc: "Payment for order"
            })
        })

        const stkData = await stkRes.json()

        // 3. Save Order to Supabase (Pending)
        // We would typically insert into 'orders' table here with status 'pending'

        return NextResponse.json({
            success: true,
            data: stkData,
            orderId: timestamp // Using timestamp as dummy order ID for now
        })

    } catch (error: any) {
        console.error('M-Pesa Error:', error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
