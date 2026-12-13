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
import { useLanguage } from "@/components/language/LanguageProvider";


const Home = () => {

  const { t } = useLanguage();

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" }
      }}
      className="min-h-0 flex-1 min-w-0 overflow-y-auto px-5 py-[clamp(1rem,4vh,3rem)] sm:px-8 sm:py-[clamp(1.5rem,5vh,4rem)] xl:flex xl:items-center xl:overflow-visible xl:px-0 xl:py-0">

      {/** Pattern */}
      <Pattern className="overflown-x-hidden" />

      <div className='grid min-h-full w-full grid-cols-1 grid-rows-[minmax(0,1fr)_auto] items-stretch gap-6 xl:grid-cols-2 xl:grid-rows-[minmax(0,1fr)] xl:items-center xl:gap-8'>

        {/** Text */}
        <div className='mx-auto flex min-h-0 w-full min-w-0 max-w-[700px] flex-col items-center justify-evenly text-center xl:mx-0 xl:max-w-[550px] xl:items-start xl:justify-center xl:text-left'>
          <h1 className='h1 mb-[clamp(1rem,3vh,2rem)] !text-[clamp(2rem,5vh,4.5rem)] !leading-[1.1] sm:mb-[clamp(1.25rem,3vh,2.5rem)] xl:!text-[clamp(3.5rem,4.5vh,4rem)] xl:!leading-[1] xl:mb-[clamp(1.5rem,3vh,2.5rem)]'>{t.home.greeting} <br />
            <TypeAnimation
              sequence={[
                t.home.roles[0], 2000,
                t.home.roles[1], 2000,
              ]}
              wrapper="span"
              speed={40}
              className="text-accent"
              repeat={Infinity}
              cursor={false}
            />
          </h1>
          <p className='max-w-[500px] mb-[clamp(1.5rem,4vh,3rem)] text-[clamp(1rem,2vh,1.25rem)]'>{t.home.description}
          </p>

          {/** Call to Action */}
          <a href="/contact" className='btn btn-lg btn-accent mb-[clamp(1.5rem,4vh,3rem)] !h-[clamp(3.5rem,7vh,4.5rem)] w-[clamp(12.5rem,35vw,16rem)]'>
            <div className='flex items-center gap-3'>
              <span className="text-[clamp(1rem,2vh,1.25rem)]">{t.home.cta}</span>
              <MdArrowOutward className='text-xl' />
            </div>
          </a>

          {/** Contact Info */}
          <div className='mb-[clamp(1rem,3vh,2rem)] flex flex-col items-center justify-center gap-[clamp(0.75rem,2vh,1.5rem)] xl:mb-0 2xl:flex-row 2xl:items-center 2xl:gap-8'>

            {/** Phone */}
            <div className='flex items-center gap-3 text-[clamp(1rem,2vh,1.25rem)]'>
              <span className='text-accent shrink-0'>
                <HiOutlinePhone />
              </span>
              <span className="whitespace-nowrap">+54 341 6603357</span>
            </div>

            {/** Email */}
            <div className='flex items-center gap-3 text-[clamp(1rem,2vh,1.25rem)]'>
              <span className='text-accent shrink-0'>
                <HiOutlineMail />
              </span>
              <span className="break-all sm:whitespace-nowrap">gabriel.acevedo.dev@gmail.com</span>
            </div>
          </div>

        </div>

        {/** Blob & Image */}
        <div className="relative z-20 mx-auto flex w-full flex-col items-center justify-center gap-[clamp(1rem,3vh,2rem)] xl:col-start-2 xl:row-start-1">
          <div className="relative hidden aspect-square w-full max-w-[560px] xl:block">
            {/** Blob */}
            <Blob containerStyles="w-full h-full" />
            {/** Avatar img */}
            <Image
              src={avatarImg}
              alt="Gabriel Acevedo"
              width={440}
              height={600}
              quality={[100, 75]}
              className='absolute -top-[10%] left-1/2 -translate-x-1/2 w-[82%] max-w-[440px] h-auto z-20'
            />
            {/** Overlay Gradient */}
            <div
              className="pointer-events-none absolute bottom-0 left-1/2 z-30 h-[90px] w-[82%] max-w-[440px] -translate-x-1/2 bg-gradient-to-t from-primary via-primary/80 to-transparent sm:h-[120px] xl:h-[164px]" />
          </div>
          <Socials
            containerStyles="flex w-full justify-center gap-[clamp(1rem,3vh,2rem)]"
            iconStyles="bg-accent text-white hover:bg-accent-hover transition w-[clamp(2.5rem,5.5vh,3.5rem)] h-[clamp(2.5rem,5.5vh,3.5rem)] text-[clamp(1.25rem,2.5vh,1.75rem)] flex items-center justify-center rounded-full cursor-pointer shrink-0" />
        </div>
      </div>

    </motion.section>
  )
}

export default Home