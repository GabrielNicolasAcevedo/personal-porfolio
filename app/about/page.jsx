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
      className="h-full min-h-0 flex items-center"
    >
      <div className='container mx-auto px-0 m-0'>
        <div className="flex flex-col xl:flex-row items-center gap-10 w-full h-full min-h-0 mx-auto">

          {/* Image Wrapper */}
         <div className="hidden xl:flex flex-col relative w-[320px] h-[496px] shrink-0 " >

            {/** Image & Social Icons */}
            <div className=' xl:flex flex-col items-center left-5 justify-center w-full h-full pt-14 max-w-[430px] relative'>
              <Image
                src={avatarImg}
                width={320}
                height={496}
                alt='Gabriel'
                className='z-20 relative shrink-0' />

              {/* Overlay */}
              <div className="w-full h-20 absolute bg-gradient-to-t from-primary via-primary/90 z-30 left-0 right-0 bottom-0" />

              {/** Blob */}
              <div className="absolute top-[80px] -left-[60px] z-10 ">
                <Blob containerStyles="w-100 h-100" />
              </div>
            </div>
            {/** Socials */}
            <div className='relative z-40 mt-4 flex left-15'>
            
              <Socials containerStyles="flex items-center justify-c gap-4 z-40 w-max transform translate-x-[30px]" iconStyles="w-[48px] h-[48px] text-[22px] text-accent hover:text-accent-hover transition-all flex items-center justify-center rounded-full cursor-pointer " />
            </div>
          </div>

          {/** Scroll Area */}
          <ScrollArea className="w-full xl:flex-1 min-w-0 h-[800px] mx-auto">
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