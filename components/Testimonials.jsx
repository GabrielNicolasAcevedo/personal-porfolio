"use client"

// import swiper react components
import { Swiper, SwiperSlide } from 'swiper/react'
// import swiper required modules
import { Autoplay } from 'swiper/modules'
// import swiper required modules
import "swiper/css"
import "swiper/css/pagination"

import { ImQuotesLeft } from "react-icons/im"

const testimonials = [
    {
        message: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iure illo quidem nam debitis, aperiam odit ad unde, fugit, aspernatur amet molestias iste atque rerum hic.",
        name: "John Doe"
    },
    {
        message: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iure illo quidem nam debitis, aperiam odit ad unde, fugit, aspernatur amet molestias iste atque rerum hic.",
        name: "John Doe"
    },
    {
        message: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iure illo quidem nam debitis, aperiam odit ad unde, fugit, aspernatur amet molestias iste atque rerum hic.",
        name: "John Doe"
    },
]

const Testimonials = () => {
    return (
        <Swiper
            modules={[Autoplay]}
            slidesPerView={1}
            loop={false}
            autoplay={{
                delay: 4000,
                disableOnInteraction: false
            }}
            className='w-full max-w-[310px] md:max-w-[520px] bg-secondary rounded-lg'>

            {testimonials.map((person, index) => {
                return (
                    <SwiperSlide key={index}>
                        <div className='flex px-8 py-6 gap-8'>
                            <ImQuotesLeft className='hidden xl:flex text-8xl text-accent shrink-0' />
                            <div className='flex flex-col gap-2'>
                                <p>{person.message}</p>
                                <p className='self-end text-accent font-semibold'>{person.name}</p>
                            </div>
                        </div>
                    </SwiperSlide>
                )
            })}
        </Swiper>
    )
}

export default Testimonials