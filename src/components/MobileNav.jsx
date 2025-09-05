import { LayoutGrid, Menu, Search, ShoppingCart, Star, User } from 'lucide-react'
import React from 'react'

const MobileNav = () => {
    return (
        <div className='px-4 py-2 md:hidden'>
            <div className='flex justify-between items-center'>
                <img src="/logo.png" alt="" className='w-[150px]' />
                <button className="border p-2 rounded-lg border-gray-300">
                    <LayoutGrid className="text-[#6c80d9]" />
                </button>
            </div>
            <div className='flex justify-between items-center mt-4 border-gray-300 border px-4 py-3 rounded-lg'>
                <input type="text" placeholder='Search products...' className='w-96' />
                <Search className='text-gray-600' />
            </div>
            <div className='flex items-center justify-center gap-7 mt-4'>
                 <User className='text-[#6c80d9] w-7 h-7'/>
                 <Star className='text-[#6c80d9] w-7 h-7'/>
                 <ShoppingCart className='text-[#6c80d9] w-7 h-7'/>
                 <Menu className='text-[#6c80d9] w-7 h-7'/>
            </div>
        </div>
    )
}

export default MobileNav
