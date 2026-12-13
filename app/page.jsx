"use client"

import { motion } from 'motion/react'
import { TypeAnimation } from 'react-type-animation';
import { MdArrowOutward } from 'react-icons/md';
import { HiOutlinePhone, HiOutlineMail } from 'react-icons/hi';

{/** Components */ }
import Blob from "@/components/Blob.jsx";
import Pattern from "@/components/Pattern.jsx";
import Socials from "@/components/Socials.jsx";
import Image from 'next/image';
import avatarImg from '@/public/assets/avatar.png';


const Home = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" }
      }}
      className="
       min-h-0 flex-1 min-w-0 items-center py-20 px-5 sm:px-8 xl:px-0 mt-5">

      {/** Pattern */}
      <Pattern className="overflown-x-hidden" />

      <div className='flex h-full min-h-0 xl:flex-row items-center justify-between min-h-0 w-full'>

        {/** Text */}
        <div className='w-full xl:w-[550px] flex flex-col mb-15 items-center xl:items-start text-center xl:text-left '>
          <h1 className='h1 flex-1 mb-6'>Hi! I'm Gabriel, <br />
            <TypeAnimation
              sequence={["Web Developer", 2000, "Web Designer", 2000]} wrapper='span'
              speed={40}
              className='text-accent'
              repeat={Infinity}
              cursor={false} />
          </h1>
          <p className='max-w-[500px] mb-[44px]'>Aspiring Full Stack Developer, passionate about learning, building, and turning ideas into reality. Always growing, always pushing forward, and never giving up.
          </p>

          {/** Call to Action */}
          <button className='btn btn-lg btn-accent mb-16'>
            <div className='flex items-center gap-3'>
              <span>Let's talk.</span>
              <MdArrowOutward className='text-xl' />
            </div>
          </button>

          {/** Contact Info */}
          <div className='flex flex-col xl:flex-row xl:items-center gap-4 xl:gap-8 mb-12 xl:mb-0 justify-center items-center'>

            {/** Phone */}
            <div className='flex items-center gap-3 text-base'>
              <span className='text-accent shrink-0'>
                <HiOutlinePhone />
              </span>
              <span className="whitespace-nowrap">+54 341 6603357</span>
            </div>

            {/** Email */}
            <div className='flex items-center gap-3 text-base'>
              <span className='text-accent shrink-0'>
                <HiOutlineMail />
              </span>
              <span className="whitespace-nowrap">gabriel.acevedo.dev@gmail.com</span>
            </div>
          </div>

          {/** Socials */}
          <Socials
            containerStyles="mt-8 flex 2xl:flex-col gap-6 2xl:flex 2xl:absolute 2xl:top-1/2 2xl:right-2 2xl:transform 2xl:-translate-x-1/2 justify-center"
            iconStyles="bg-accent text-white hover:bg-accent-hover transition w-[48px] h-[48px] text-[22px] flex items-center justify-center rounded-full cursor-pointer shrink-0" />
        </div>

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
            quality={[100,75]}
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