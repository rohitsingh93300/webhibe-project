import { Star } from 'lucide-react'
import React from 'react'

const ProductCard = ({item}) => {
  return (
    <div className='border border-gray-300 shadow rounded-2xl overflow-hidden'>
      <img src={item.img} alt="" className='hover:scale-110 transition-transform duration-300'/>
      <div className='flex justify-between overflow-hidden items-center px-5 border-t border-gray-200 pt-3'>
        <p className='text-gray-500'>{item.category}</p>
        <div className='flex'>
          <Star fill='#ffaa9c' className='text-[#ffaa9c] w-5'/>
          <Star fill='#ffaa9c' className='text-[#ffaa9c] w-5'/>
          <Star fill='#ffaa9c' className='text-[#ffaa9c] w-5'/>
          <Star fill='#ffaa9c' className='text-[#ffaa9c] w-5'/>
          <Star className='text-gray-500 w-5'/>
        </div>
      </div>
      <h1 className='px-5 py-2 hover:text-[#5b8bf4] duration-300 cursor-pointer'>{item.name}</h1>
      <div className='flex items-center justify-between px-5 pb-7'>
        <h1 className='font-bold text-gray-700 text-lg'>{item.price} <span className='line-through text-sm text-gray-500 font-normal pl-1 scroll-pt-5'>$30</span></h1>
        <p className='text-gray-400'>1 Pack</p>
      </div>
    </div>
  )
}

export default ProductCard
