"use client"

import { motion} from 'motion/react'

const Services = () => {
  return (
    <motion.section
      initial={{opacity: 0}}
      animate={{
        opacity: 1,
        transition: { delay:2.4, duration:0.4, ease: "easeIn"}
      }}
    >
      Services
      
    </motion.section>
  )
}

export default Services