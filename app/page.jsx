"use client"

import { motion } from 'motion/react'
import Blob from "@/components/Blob.jsx";
import Image from 'next/image';
import avatarImg from '@/public/assets/avatar.png'

const Home = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" }
      }}
      className="
       min-h-screen flex items-center py-20 px-5 sm:px-8 xl:px-0">
      <div className='flex flex-col xl:flex-row items-center justify-between w-full'>
        {/** Text */}
        <div className='w-full xl:w-[550px]'>text</div>

        {/** Blob & Image */}
        <div className="relative z-20 w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] xl:w-[560px] xl:h-[560px] shrink-0">
          {/** Blob */}
          <Blob containerStyles="w-full h-full" />
          {/** Avatar img */}
          <Image
            src={avatarImg}
            alt="Gabriel Acevedo"
            width={440}
            height={600}
            quality={100}
            className='absolute -top-[10%] left-1/2 -translate-x-1/2 w-[82%] max-w-[440px] h-auto z-20'
          />
          {/** Overlay Gradient */}
          <div
            className="absolute bottom-0 left-0 w-full h-[90px] sm:h-[120px] xl:h-[164px] z-30 pointer-events-none bg-gradient-to-t from-primary via-primary/80 to-transparent" />
        </div>
      </div>

    </motion.section>
  )
}

export default Home