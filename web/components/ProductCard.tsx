import Image from 'next/image'
import Link from 'next/link'

export default function ProductCard({ product, onAdd }: { product: any, onAdd: (p: any) => void }) {
    return (
        <div className="group bg-white rounded-2xl p-4 hover:shadow-xl transition-all duration-300 border border-gray-100">
            <Link href={`/products/${product.id}`} className="block relative aspect-square bg-secondary rounded-xl overflow-hidden mb-4">
                {product.image_url ? (
                    <Image
                        src={product.image_url}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                        No Image
                    </div>
                )}

                {/* Quick Add Button */}
                <button
                    onClick={(e) => {
                        e.preventDefault()
                        onAdd(product)
                    }}
                    className="absolute bottom-3 right-3 bg-white text-primary w-10 h-10 rounded-full flex items-center justify-center shadow-md translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary hover:text-white"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                </button>
            </Link>

            <div>
                <h3 className="font-bold text-foreground text-lg mb-1 group-hover:text-primary transition-colors line-clamp-1">
                    {product.name}
                </h3>
                <div className="flex items-center justify-between">
                    <p className="text-accent-red font-bold text-lg">KSh {product.price.toLocaleString()}</p>
                    <div className="flex text-yellow-400 text-xs gap-0.5">
                        {[...Array(5)].map((_, i) => (
                            <svg key={i} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
