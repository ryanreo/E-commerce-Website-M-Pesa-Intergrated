import Link from 'next/link'

export default function Hero() {
    return (
        <section className="container py-8">
            <div className="rounded-3xl overflow-hidden relative bg-[#F4F1EA] h-[400px] md:h-[500px] flex items-center">
                {/* Background Decorative Circles */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E49B57]/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#FF4444]/5 rounded-full -translate-x-1/2 translate-y-1/2 blur-3xl"></div>

                <div className="relative z-10 w-full px-8 md:px-20 grid md:grid-cols-2 items-center gap-8">
                    <div className="text-center md:text-left space-y-6">
                        <span className="bg-white text-primary px-4 py-2 rounded-full text-sm font-bold shadow-sm inline-block mb-2">
                            NEW COLLECTION
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
                            Playful Styles for
                            <span className="text-primary block">Happy Kids</span>
                        </h1>
                        <p className="text-muted text-lg max-w-md mx-auto md:mx-0">
                            Discover comfortable, durable, and stylish outfits for every adventure.
                        </p>
                        <Link
                            href="/shop"
                            className="inline-block bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-600 transition-transform hover:scale-105 shadow-lg shadow-orange-200"
                        >
                            Shop Now
                        </Link>
                    </div>

                    {/* Hero Image Mockup */}
                    <div className="hidden md:block relative h-full min-h-[400px]">
                        {/* Placeholder for a cute kid image */}
                        <div className="absolute inset-0 bg-gray-200 rounded-2xl flex items-center justify-center text-gray-400">
                            Hero Image Area
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
