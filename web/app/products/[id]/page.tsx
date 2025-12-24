'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useCart } from '@/context/CartContext'
import Image from 'next/image'
import { useParams } from 'next/navigation'

export default function ProductPage() {
    const { id } = useParams()
    const [product, setProduct] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const { addItem } = useCart()

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .eq('id', id)
                .single()

            if (data) setProduct(data)
            setLoading(false)
        }
        fetchProduct()
    }, [id])

    if (loading) return <div className="p-20 text-center">Loading product...</div>
    if (!product) return <div className="p-20 text-center">Product not found.</div>

    return (
        <div className="container py-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
                    {product.image_url ? (
                        <Image
                            src={product.image_url}
                            alt={product.name}
                            fill
                            className="object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                    )}
                </div>

                <div className="flex flex-col justify-center">
                    <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
                    <p className="text-2xl text-gray-600 mb-6">KSh {product.price.toLocaleString()}</p>

                    <div className="prose mb-8 text-gray-600">
                        {product.description || 'No description available for this product.'}
                    </div>

                    <button
                        onClick={() => addItem(product)}
                        className="bg-black text-white py-4 px-8 rounded-full font-bold text-lg hover:bg-gray-800 transition-colors w-fit"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    )
}
