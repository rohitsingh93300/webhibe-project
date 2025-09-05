import { Search, ShoppingCart, Star, User } from 'lucide-react'
import React from 'react'

const Navbar = () => {
    return (
        <div className='mb-2 hidden md:block'>
            <div className='max-w-7xl mx-auto flex items-center justify-between py-2'>
                {/* logo section */}
                <img src="/logo.png" alt="" className='w-32' />
                <div className='flex '>
                    <select  className='text-gray-500 border-gray-300 border px-4 rounded-l-lg'>
                        <option value="Vegetables">Vegetables</option>
                        <option value="Cold Drinks">Cold Drinks</option>
                        <option value="Fruits">Fruits</option>
                        <option value="Bakery">Bakery</option>
                    </select>
                    <div className='flex justify-between items-center border-gray-300 border px-4 py-3 rounded-r-lg'>
                        <input type="text" placeholder='Search products...' className='w-96 border-none focus:outline-none'/>
                        <Search className='text-gray-600' />
                    </div>
                </div>

                <div className='flex items-center gap-7'>
                    <div className='flex gap-2 items-center'>
                        <User className='text-[#6c80d9] w-10 h-10'/>
                        <div>
                            <h3>Account</h3>
                            <h1 className='font-semibold'>Login</h1>
                        </div>
                    </div>
                    <div className='flex gap-2 items-center'>
                        <Star className='text-[#6c80d9] w-10 h-10'/>
                        <div>
                            <h3>3 items</h3>
                            <h1 className='font-semibold'>Whislist</h1>
                        </div>
                    </div>
                    <div className='flex gap-2 items-center'>
                        <ShoppingCart className='text-[#6c80d9] w-10 h-10'/>
                        <div className='-space-y-1'>
                            <h3>4 items</h3>
                            <h1 className='font-semibold'>Cart</h1>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Navbar
