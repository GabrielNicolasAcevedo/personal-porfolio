"use client"

// import swiper react components
import { Swiper, SwiperSlide } from 'swiper/react'
// import swiper required modules
import { Autoplay } from 'swiper/modules'
// import swiper required modules
import "swiper/css"
import "swiper/css/pagination"

import { ImQuotesLeft } from "react-icons/im"

const strengths = [
  {
    message:
      "I enjoy turning complex problems into simple, practical solutions. I focus on understanding the problem before jumping into code.",
    name: "Problem Solver",
  },
  {
    message:
      "I'm committed to continuous learning. Every project is an opportunity to improve my technical skills and write better, more maintainable code.",
    name: "Continuous Learner",
  },
  {
    message:
      "I believe good development goes beyond making things work. I care about clean interfaces, responsive layouts, accessibility, and user experience.",
    name: "User-Focused Developer",
  },
  {
    message:
      "I take ownership of my work, embrace challenges, and see debugging as part of the learning process. I'm always looking for ways to improve.",
    name: "Growth Mindset",
  },
];

const MyApproach = () => {
    return (
        <Swiper
            //modules={[Autoplay]}
            loop={false}
            autoplay={{
                delay: 4000,
                disableOnInteraction: false
            }}
            className='w-full max-w-[400px] sm:max-w-[600px] bg-secondary rounded-lg'>

            {strengths.map((person, index) => {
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

export default MyApproach