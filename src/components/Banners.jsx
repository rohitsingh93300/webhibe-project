import React from 'react'

const Banners = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto my-10 px-4 md:px-0">
            {/* Tasty Snack & Fast food Card */}
            <div className="relative group overflow-hidden rounded-3xl bg-gradient-to-br bg-[#faf1e3] p-8 min-h-[300px] flex items-center">
                <div className="absolute inset-0">
                    {/* Main diagonal stripes */}
                    <div className="absolute top-0 left-0 group-hover:h-[500px] duration-300 w-96 h-[600px] bg-[#f5dbb5] transform rotate-45 -translate-x-40 -translate-y-56" />
                    <div className="absolute top-0 right-0 w-96 group-hover:w-80 duration-300 h-96 bg-[#f5dbb5] transform rotate-45 translate-x-48 translate-y-48" />
                </div>

                <div className="flex flex-col md:flex-row items-center gap-8 w-full relative z-10">
                    {/* Image placeholder for bakery basket */}
                    <div className="flex-shrink-0">
                        <img
                            src="/ban1.png"
                            alt="Basket of baked goods"
                            className="w-60 h-60 object-contain"
                        />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3 text-balance">Tasty Snack & Fast food</h2>
                        <p className="text-gray-600 mb-6 text-lg">The flavour of something special</p>
                        <button
                            variant="outline"
                            className="bg-white/80 hover:bg-white border-gray-300 text-gray-700 px-6 py-2 rounded-full font-medium"
                        >
                            Shop Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Fresh Fruits & Vegetables Card */}
            <div className="relative group overflow-hidden rounded-3xl bg-[#ffe8ee] p-8 min-h-[300px] flex items-center">
                <div className="absolute inset-0">
                    {/* Main diagonal stripes */}
                    <div className="absolute top-0 left-0 group-hover:h-[500px] duration-300 w-96 h-[600px] bg-[#ffc7ce] transform rotate-45 -translate-x-40 -translate-y-56" />
                    <div className="absolute top-0 right-0 group-hover:w-80 duration-300 w-96 h-96 bg-[#ffc7ce] transform rotate-45 translate-x-48 translate-y-48" />
                </div>

                <div className="flex flex-col md:flex-row items-center gap-8 w-full relative z-10">
                    {/* Image placeholder for fruits and vegetables */}
                    <div className="flex-shrink-0">
                        <img
                            src="/ban2.png"
                            alt="Fresh fruits and vegetables"
                            className="w-60 h-60 object-contain"
                        />
                    </div>

                    {/* Content */}
                    <div className="flex-1 ">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3 text-balance">
                            Fresh Fruits & Vegetables
                        </h2>
                        <p className="text-gray-600 mb-6 text-lg">A healthy meal for every one</p>
                        <button
                            variant="outline"
                            className="bg-white/80 hover:bg-white border-gray-300 text-gray-700 px-6 py-2 rounded-full font-medium"
                        >
                            Shop Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Banners
