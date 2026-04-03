import { ArrowRight, BadgePercent, CirclePercent } from 'lucide-react'
import React from 'react'

const Hero = () => {
    return (
        <>
            <section className="max-lg:bg-[url(/hero.jpg)] bg-no-repeat bg-cover bg-center lg:bg-[#cebdb5] h-screen md:h-136  overflow-hidden flex items-center justify-between md:px-6 w-full">
                <div className='w-1/2 pl-10 '>
                    {/* sale */}
                    <div className='inline-block  bg-white/60 backdrop-blur-sm 
                    rounded-full px-3 py-1 text-xl'>
                        <div className='flex items-center justify-center gap-x-2 '>
                            <BadgePercent fill='#7f5539' className='text-white w-8 h-8' />
                            <span className='font-semibold'>50% OFF </span>Summer Super Sale
                        </div>
                    </div>

                    {/* title */}
                    <h1 className='text-5xl font-medium leading-relaxed'>
                        Step into style: Your
                        <br />
                        Ultimate Fashion Destination
                    </h1>

                    {/* description */}
                    <p className=''>Lorem ipsum dolor sit amet consectetur <br /> adipisicing elit. Corrupti, quis!</p>

                    {/* buttone */}
                    <button className='flex items-center justify-centergap-x-4 bg-[#583101] px-6 py-3 my-4 gap-x-4 active:scale-95
                                    active:rounded-md text-white '>Shop Now <ArrowRight /></button>
                </div>
                <img src="/hero2.png" alt="hero-img" className='object-cover ' />
            </section>
        </>
    )
}

export default Hero
