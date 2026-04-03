import { ArrowRight } from 'lucide-react'
import React from 'react'

const Offer = () => {
  return (
    <>
        <section className='w-full grid grid-cols-1 md:grid-cols-2 bg-[#f7f3ef]'>
            {/* image */}
            <div className=''>
                <img src="/Images/home1.png" alt="offer image" />
            </div>
            {/* text */}
            <div className='px-6 py-2 flex flex-col justify-center items-start'>
                <p className='text-md font-normal py-3'>Limited Time Offers</p>
                <h1 className='text-4xl font-bold leading-normal py-3'>25% Off All Fashion <br /> Favorites - Limited Time !</h1>
                <p className='pt-10 text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing <br /> elit. Iste soluta iure esse asperiores.</p>

                <button className='flex items-center justify-centergap-x-4 bg-[#583101] px-6 py-3 my-4 gap-x-4 active:scale-95
                active:rounded-md text-white '>Shop Now <ArrowRight /></button>
            </div>
        </section>
    </>
  )
}

export default Offer
