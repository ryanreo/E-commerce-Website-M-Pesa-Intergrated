'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import Image from 'next/image'

export default function AdminProductsPage() {
    const [loading, setLoading] = useState(false)
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [description, setDescription] = useState('')
    const [image, setImage] = useState<File | null>(null)

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            let imageUrl = null

            // 1. Upload Image
            if (image) {
                const fileExt = image.name.split('.').pop()
                const fileName = `${Math.random()}.${fileExt}`
                const { error: uploadError, data } = await supabase.storage
                    .from('product-images')
                    .upload(fileName, image)

                if (uploadError) throw uploadError

                // Get Public URL
                const { data: publicUrlData } = supabase.storage
                    .from('product-images')
                    .getPublicUrl(fileName)

                imageUrl = publicUrlData.publicUrl
            }

            // 2. Insert to Database
            const { error: dbError } = await supabase
                .from('products')
                .insert([
                    {
                        name,
                        price: parseFloat(price),
                        description,
                        image_url: imageUrl,
                    }
                ])

            if (dbError) throw dbError

            alert('Product added successfully!')
            // Reset form
            setName('')
            setPrice('')
            setDescription('')
            setImage(null)

        } catch (error: any) {
            alert('Error: ' + error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Add New Product</h1>

            <form onSubmit={handleUpload} className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
                <div>
                    <label className="block text-sm font-medium mb-2">Product Name</label>
                    <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-2 border rounded-md"
                        placeholder="e.g. Luxury Watch"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Price (KSh)</label>
                    <input
                        type="number"
                        required
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full p-2 border rounded-md"
                        placeholder="0.00"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea
                        required
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full p-2 border rounded-md h-32"
                        placeholder="Product details..."
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Product Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setImage(e.target.files?.[0] || null)}
                        className="w-full border rounded-md p-2"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 disabled:opacity-50"
                >
                    {loading ? 'Uploading...' : 'Add Product'}
                </button>
            </form>
        </div>
    )
}
