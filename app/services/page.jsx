"use client"

import { motion } from 'motion/react'
import { useLanguage } from "@/components/language/LanguageProvider";

//import swiper react components
import { Swiper, SwiperSlide } from 'swiper/react'

//import swiper modules
import { Pagination } from 'swiper/modules'

//import swiper styles
import "swiper/css"
import "swiper/css/pagination"

import Image from "next/image";
import {
  MdOutlineArrowOutward, MdArrowRightAlt
} from "react-icons/md"


const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: "/assets/services/design.svg",
      title: t.services.items[0],
    },
    {
      icon: "/assets/services/frontend.svg",
      title: t.services.items[1],
    },
    {
      icon: "/assets/services/backend.svg",
      title: t.services.items[2],
    },
    {
      icon: "/assets/services/seo.svg",
      title: t.services.items[3],
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" }
      }}
      className='h-screen min-h-0 flex items-center'
    >
      <div className='container mx-auto w-full flex flex-col gap-16'>

        {/** Text */}
        <div className='flex flex-col xl:flex-row justify-between items-start xl:items-center gap-8' >
          {/** Headline */}
          <h2 className="h2 max-w-[480px] text-left xl:mb-0">
            {t.services.heading.first}{" "}
            <span className="text-accent">
              {t.services.heading.highlight}
            </span>{" "}
            {t.services.heading.last}
          </h2>
          {/** btn */}
          <button className="btn btn-lg btn-accent flex gap-2">
            {t.services.button}
            <MdArrowRightAlt className="text-2xl" />
          </button>
        </div>

        {/** Slider */}
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          modules={[Pagination]}
          pagination={{ clickable: true, dynamicBullets: true }}
          className='h-[320px]'>
          {services.map((item, index) => {
            return (
              <SwiperSlide key={index}>
                <div className='bg-secondary/90 w-full h-[284px] rounded-[20px] px-[30px] py-[40px] flex flex-col justify-between'>
                  <div className='flex items-center justify-between mb-12'>
                    <Image src={item.icon} width={48} height={48} alt="" />
                    <div className='w-12 h-12 bg-accent rounded-full flex items-center justify-center cursor-pointer text-2xl hover:rotate-45 transition-all '>
                      <MdOutlineArrowOutward />
                    </div>
                  </div>
                  <h5 className='text-[22px] font-medium max-w-[240px] '>
                    {item.title}
                  </h5>
                </div>
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>

    </motion.section>
  )
}

export default Services