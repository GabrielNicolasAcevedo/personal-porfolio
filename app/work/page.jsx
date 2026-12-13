"use client"

import { motion } from 'motion/react'

// swiper
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import "swiper/css"
import "swiper/css/pagination"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from 'next/link'
import Image from 'next/image'
import { MdArrowOutward } from 'react-icons/md'
import { FaGithub } from 'react-icons/fa'


const projects = [
  {
    id: 1,
    category: "frontend",
    title: "LaunchWave Landing Page",
    description: "Responsive landing page built to showcase a digital product.",
    image: "/assets/work/thumb1.png",
    link: "",
    github: "",
    tech: ["React", "Tailwind CSS", "Framer Motion"]
  },
  {
    id: 2,
    category: "frontend",
    title: "Nextfolio Portfolio Site",
    description: "Modern developer portfolio with animated page transitions.",
    image: "/assets/work/thumb2.png",
    link: "",
    github: "",
    tech: ["Next.js", "Tailwind CSS", "Shadcn UI"]
  },
  {
    id: 3,
    category: "fullstack",
    title: "AuthBoard Dashboard",
    description: "Full-stack dashboard with user authentication and data management.",
    image: "/assets/work/thumb3.png",
    link: "",
    github: "",
    tech: ["MongoDB", "Express", "React", "Node.js"]
  },
  {
    id: 4,
    category: "fullstack",
    title: "ChatSync Platform",
    description: "Real-time messaging platform with user authentication.",
    image: "/assets/work/thumb4.png",
    link: "",
    github: "",
    tech: ["MERN", "Socket.IO", "Redux"]
  },
  {
    id: 5,
    category: "uiux",
    title: "FlowMobile App Design",
    description: "Mobile-first application interface focused on usability.",
    image: "/assets/work/thumb5.png",
    link: "",
    github: "",
    tech: ["Figma", "Adobe XD"]
  },
  {
    id: 6,
    category: "uiux",
    title: "FinTrack Dashboard",
    description: "Clean financial dashboard designed for tracking expenses and budgets.",
    image: "/assets/work/thumb2.png",
    link: "/assets/work/thumb1.png",
    github: "",
    tech: ["Figma", "Prototyping", "UI Design"]
  },
  {
    id: 7,
    category: "branding",
    title: "Nova Studio Identity",
    description: "Visual identity and branding concept for a creative digital agency.",
    image: "/assets/work/thumb4.png",
    link: "",
    github: "",
    tech: ["Illustrator", "Photoshop", "Brand Identity"]
  },
  {
    id: 8,
    category: "branding",
    title: "Urban Coffee Branding",
    description: "Brand identity concept for a modern specialty coffee shop.",
    image: "/assets/work/thumb3.png",
    link: "",
    github: "",
    tech: ["Illustrator", "Figma", "Brand Design"]
  },
];

const categories = ["frontend", "fullstack", "uiux", "branding"];


const Work = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" }
      }}
      className='flex-1 py-4 sm:py-6 md:min-h-0 md:py-0'
    >
      <div className='container mx-auto grid h-full min-h-0 w-full min-w-0 grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(min-content,1fr)] md:grid-rows-[auto_minmax(0,1fr)] md:pt-10 xl:pt-12'>
        {/** Heading */}
        <h2 className='h2 mb-4 max-w-[600px] sm:mb-6 xl:mb-8'>
          My <span className='text-accent'>Work</span>
        </h2>

        {/** Tabs */}
        <Tabs
          defaultValue="frontend"
          className="flex h-full w-full min-w-0 flex-col gap-4 md:min-h-0 xl:gap-5" >

          <TabsList className="grid grid-cols-2 sm:grid-cols-4 w-full min-w-0 !h-auto gap-3">
            {categories.map((category) => {
              return (
                <TabsTrigger
                  key={category}
                  value={category}
                  className=" capitalize border border-white/10 data-active:bg-accent data-active:border-accent data-active:text-white h-[48px] px-6 rounded-full cursor-pointer" >
                  {category === "uiux" ? "UI UX Design" : category}
                </TabsTrigger>
              )
            })}
          </TabsList>

          {/** Tabs Content */}
          <div className='flex h-full w-full min-w-0 flex-1 flex-col md:min-h-0'>
            {categories.map((category) => {
              return (
                <TabsContent key={category} value={category} className="w-full min-w-0 flex-1 md:min-h-0">
                  <Swiper
                    modules={[Pagination]}
                    pagination={{
                      clickable: true,
                      dynamicBullets:true
                    }}
                    slidesPerView={1}
                    spaceBetween={30}
                    className="h-full w-full min-w-0"
                  >
                    {projects.filter((project) => project.category === category).map((project) => {
                      return (
                        <SwiperSlide key={project.id} className='h-full'>
                          <div className='grid h-full min-w-0 grid-cols-1 items-center gap-8 md:grid-cols-2 xl:gap-12'>
                            {/** Project Info */}
                            <div className='w-full max-w-[380px] flex flex-col gap-6 xl:gap-8 xl:pt-6 order-2 xl:order-none'>
                              {/** Title */}
                              <h3 className='h3'>{project.title}</h3>
                              {/** Tech */}
                              <div className='xl:mb-4 max-w-[300px] min-h-[130px]'>
                                <p className='mb-4'>Technologies Used</p>
                                <ul className='flex flex-wrap gap-4'>
                                  {project.tech.map((item, index) => {
                                    return (
                                      <li
                                        key={index}
                                        className='flex items-center gap-4 bg-[#a883ff]/13 h-[28px] px-[14px] rounded-full'>
                                        {item}
                                      </li>
                                    )
                                  })}
                                </ul>
                              </div>

                              {/** btns */}
                              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                <Link href={project.link} className='btn btn-sm btn-accent flex gap-2'>
                                    <MdArrowOutward className='text-lg' />
                                    <span>Live Projects</span>
                                </Link>
                                <Link href={project.github} className='btn btn-sm btn-white flex gap-2'>
                                    <FaGithub className='text-lg' />
                                    <span>Live Projects</span>
                                </Link>
                              </div>
                            </div>
                            {/** Project Img */}
                            <div className='relative order-1 h-[240px] w-full overflow-hidden rounded-lg bg-pink-50/10 sm:h-[280px] md:h-[min(55vh,520px)] xl:order-none xl:h-[min(60vh,640px)]'>
                              <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className='object-cover'
                              />
                            </div>
                          </div>
                        </SwiperSlide>
                      )
                    })}
                  </Swiper>
                </TabsContent>
              )
            })}
          </div>
        </Tabs>
      </div>

    </motion.section>
  )
}

export default Work