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

import { useLanguage } from "@/components/language/LanguageProvider";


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

  const { t } = useLanguage();

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" }
      }}
      className='h-full min-h-0 min-w-0 flex-1 overflow-hidden py-[clamp(0.25rem,1vh,0.75rem)] sm:py-[clamp(0.375rem,1.25vh,1rem)] md:py-0 xl:flex xl:items-center'
    >
      <div className='container mx-auto grid h-full min-h-0 w-full min-w-0 grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] md:pt-[clamp(0rem,3vh,1.5rem)] xl:h-[min(74vh,44rem)] xl:self-center xl:pt-[clamp(0rem,4vh,2rem)]'>
        {/** Heading */}
        <h2 className="h2 mb-[clamp(0.25rem,1.5vh,0.75rem)] max-w-[600px] text-center !text-[clamp(1.5rem,4vh,2.375rem)] !leading-tight md:text-left xl:mb-4">
          {t.work.heading.first}{" "}
          <span className="text-accent">
            {t.work.heading.highlight}
          </span>
        </h2>

        {/** Tabs */}
        <Tabs
          defaultValue="frontend"
          className="flex h-full min-h-0 w-full min-w-0 flex-col gap-[clamp(0.375rem,1.25vh,1rem)] md:gap-4 xl:gap-5" >

          <TabsList className="grid w-full min-w-0 grid-cols-2 gap-[clamp(0.375rem,1vh,0.75rem)] !h-auto sm:grid-cols-4">
            {categories.map((category) => {
              return (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="h-[clamp(2rem,6vh,3rem)] min-w-0 cursor-pointer whitespace-nowrap rounded-full border border-white/10 px-2 text-[clamp(0.7rem,1.8vh,1rem)] capitalize leading-tight data-active:border-accent data-active:bg-accent data-active:text-white sm:px-4 md:px-6" >
                  {t.work.categories[category]}
                </TabsTrigger>
              )
            })}
          </TabsList>

          {/** Tabs Content */}
          <div className='flex min-h-0 w-full min-w-0 flex-1 flex-col overflow-hidden'>
            {categories.map((category) => {
              return (
                <TabsContent key={category} value={category} className="flex min-h-0 w-full min-w-0 flex-1 flex-col overflow-hidden">
                  <Swiper
                    modules={[Pagination]}
                    pagination={{
                      clickable: true,
                      dynamicBullets: true
                    }}
                    slidesPerView={1}
                    spaceBetween={30}
                    className="h-full min-h-0 w-full min-w-0"
                  >
                    {projects.filter((project) => project.category === category).map((project) => {
                      return (
                        <SwiperSlide key={project.id} className='h-full min-h-0'>
                          <div className='grid h-full min-h-0 min-w-0 grid-cols-1 items-center gap-[clamp(0.375rem,1.25vh,1rem)] pb-[clamp(2rem,8vh,3rem)] sm:gap-[clamp(0.5rem,1.5vh,1.25rem)] md:grid-cols-2 md:gap-8 xl:gap-12'>

                            {/** Project Info */}
                            <div className='order-2 mx-auto flex min-h-0 w-full max-w-[380px] flex-col items-center gap-[clamp(0.375rem,1.25vh,1rem)] text-center md:mx-0 md:items-start md:text-left xl:order-none xl:gap-8 xl:pt-6'>

                              {/** Title */}
                              <h3 className='h3 w-full text-center !text-[clamp(1rem,3vh,2rem)] !leading-tight md:text-left'>
                                {t.work.projects[project.id].title}
                              </h3>

                              {/** Description */}
                              <p className="w-full text-sm leading-relaxed text-white/70">
                                {t.work.projects[project.id].description}
                              </p>

                              {/** Tech */}
                              <div className='w-full max-w-[300px] min-h-0 xl:mb-4'>
                                <p className='mb-1 text-[clamp(0.75rem,1.8vh,1rem)]'>{t.work.technologies}</p>
                                <ul className='flex flex-wrap justify-center gap-[clamp(0.25rem,1vh,0.5rem)] md:justify-start'>
                                  {project.tech.map((item, index) => {
                                    return (
                                      <li
                                        key={index}
                                        className='flex min-h-[clamp(1.25rem,3vh,1.75rem)] items-center gap-2 rounded-full bg-[#a883ff]/13 px-3 py-0.5 text-[clamp(0.625rem,1.6vh,0.875rem)] leading-tight whitespace-nowrap'>
                                        {item}
                                      </li>
                                    )
                                  })}
                                </ul>
                              </div>

                              {/** btns */}
                              <div className='grid w-full grid-cols-1 gap-[clamp(0.25rem,1vh,0.5rem)] sm:grid-cols-2'>

                                <Link href={project.link} className='btn btn-sm btn-accent flex !h-[clamp(2rem,7vh,3.5rem)] w-full min-w-0 gap-2 px-3 text-[clamp(0.75rem,1.8vh,0.9375rem)]'>
                                  <MdArrowOutward className='text-lg' />
                                  <span>{t.work.liveProject}</span>
                                </Link>

                                <Link href={project.github} className='btn btn-sm btn-white flex !h-[clamp(2rem,7vh,3.5rem)] w-full min-w-0 gap-2 px-3 text-[clamp(0.75rem,1.8vh,0.9375rem)]'>
                                  <FaGithub className='text-lg' />
                                  <span>{t.work.sourceCode}</span>
                                </Link>

                              </div>
                            </div>
                            {/** Project Img */}
                            <div className='relative order-1 h-[clamp(3rem,18vh,12rem)] min-h-0 w-full overflow-hidden rounded-lg bg-pink-50/10 sm:h-[clamp(5rem,22vh,14rem)] md:h-[min(45vh,26rem)] xl:order-none xl:h-[min(40vh,30rem)] [@media(max-height:28rem)_and_(max-width:40rem)]:hidden'>
                              <Image
                                src={project.image}
                                alt={t.work.projects[project.id].title}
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