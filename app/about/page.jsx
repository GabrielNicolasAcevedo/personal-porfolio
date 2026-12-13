"use client"

import { motion } from 'motion/react'
import Image from 'next/image'
import { ScrollArea } from '@/components/ui/scroll-area'
import Stats from '@/components/Stats'
import MyApproach from '@/components/MyApproach'
import Info from '@/components/Info'
import Journey from '@/components/Journey'
import Skills from '@/components/Skills'
import avatarImg from '@/public/assets/avatar.png';
import Blob from "@/components/Blob.jsx";
import Socials from "@/components/Socials.jsx";



const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" }
      }}
      className="h-full min-h-0"
    >
      <div className='container mx-auto m-0 h-full min-h-0 px-0'>
        <div className="grid h-full min-h-0 w-full grid-cols-1 grid-rows-[auto_minmax(0,1fr)] items-stretch gap-6 xl:grid-cols-[320px_minmax(0,1fr)] xl:grid-rows-1 xl:items-center xl:gap-10">

          {/* Image Wrapper */}
          <div className="relative mx-auto flex w-[160px] flex-col items-center sm:w-[180px] xl:mx-0 xl:w-[320px]">
            <div className="relative w-full">
              <Image
                src={avatarImg}
                width={320}
                height={496}
                alt='Gabriel'
                className='relative z-20 block h-auto w-full' />

              {/* Overlay */}
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 h-12 w-full bg-gradient-to-t from-primary via-primary/90 xl:h-20" />

              {/** Blob */}
              <div className="absolute left-0 top-1/2 z-10 -translate-y-1/2">
                <Blob containerStyles="h-[160px] w-[160px] sm:h-[180px] sm:w-[180px] xl:h-[320px] xl:w-[320px]" />
              </div>
            </div>

            {/** Socials */}
            <div className='relative z-40 mt-2 flex xl:mt-4'>
              <Socials containerStyles="flex items-center justify-center gap-4" iconStyles="w-[48px] h-[48px] text-[22px] text-accent hover:text-accent-hover transition-all flex items-center justify-center rounded-full cursor-pointer " />
            </div>
          </div>

          {/** Scroll Area */}
          <ScrollArea className="h-full min-h-0 w-full min-w-0 mx-auto xl:h-[min(68vh,34rem)] xl:self-center">
            <div className='px-5 pb-6'>
             <div className='max-w-[540px] mx-auto'>

              <div className='flex items-center gap-3 mb-4'>
                <div className='w-2 h-2 bg-accent rounded-full' />
                <p>About me</p>
              </div>
              <h2 className='h2 mb-6'>
                <span className='text-accent'>Gabriel</span> Acevedo
              </h2>
              <p className='max-w-[540px] mb-12'>
                I'm a passionate developer who believes in continuous learning and growth.
                I enjoy turning ideas into functional, meaningful digital experiences,
                solving problems, and challenging myself with every project.
                I'm constantly improving my skills, building real-world applications,
                and working towards becoming a better developer every day.
              </p>

              <div className='flex flex-col items-center gap-16'>
                <Stats />
                <MyApproach />
                <Info />
                <Journey />
                <Skills />
             </div>
              </div>
            </div>
          </ScrollArea>

        </div>
      </div>

    </motion.section>
  )
}

export default About