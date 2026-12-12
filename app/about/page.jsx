"use client"

import { motion } from 'motion/react'
import Image from 'next/image'
import { ScrollArea } from '@/components/ui/scroll-area'
import Stats from '@/components/Stats'
import MyApproach from '@/components/MyApproach'
import Info from '@/components/Info'
import Journey from '@/components/Journey'
import Skills from '@/components/Skills'


const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" }
      }}
      className='min-h-screen xl:h-screen flex items-start xl:items-center pt-2 xl:pt-0'
    >
      <div className='container mx-auto px-0'>
        <div className='flex flex-col xl:flex-row items-center gap-24 w-full h-[680px]'>

          {/** Image & Social Icons */}
          <div className='hidden xl:flex w-full h-full pt-14 max-w-[430px] relative bg-pink-50/10'>
            1
          </div>

          {/** Scroll Area */}
          <ScrollArea className='w-full h-[680px]'>
            <div className='pr-5 pb-6'>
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
                <Stats/>
                <MyApproach/>
                <Info />
                <Journey/>
                <Skills/>
              </div>
            </div>
          </ScrollArea>

        </div>
      </div>

    </motion.section>
  )
}

export default About