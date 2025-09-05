import React from 'react'
import ProductCard from './ProductCard'

const DayOfTheDeal = () => {

    const products = [
        {
           img:"https://maraviyainfotech.com/projects/blueberry-tailwind/assets/img/product/1.jpg",
           category:"Chocos",
           name:"Mixed Fruit Chocolates Pack",
           price:"$25"
        },
        {
           img:"https://maraviyainfotech.com/projects/blueberry-tailwind/assets/img/product/2.jpg",
           category:"Juice",
           name:"Organic Apple juice Pack",
           price:"$15"
        },
        {
           img:"https://maraviyainfotech.com/projects/blueberry-tailwind/assets/img/product/3.jpg",
           category:"Juice",
           name:"Mixed Almond nuts juice Pack",
           price:"$32"
        },
        {
           img:"https://maraviyainfotech.com/projects/blueberry-tailwind/assets/img/product/4.jpg",
           category:"Fruits",
           name:"Fresh Mango Slice Juice",
           price:"$25"
        },
    ]
    return (
        <div className='mt-10'>
            <div className='max-w-7xl mx-auto'>
                <h1 className='font-semibold text-3xl text-center md:text-start'>Day Of The <span className='text-[#6c80d9]'>Deal</span></h1>
                <p className='text-gray-600 mt-1 text-center md:text-start'>Don't wait. The time will never be just right.</p>
                <div className='grid grid-cols-1 md:grid-cols-4  gap-7 mt-10 px-4 md:px-0'>
                    {
                        products.map((item) => {
                            return <ProductCard item={item}/>
                        })
                    }
                </div>

            </div>
        </div>
    )
}

export default DayOfTheDeal
