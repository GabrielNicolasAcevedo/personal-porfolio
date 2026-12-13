"use client"

import { motion } from 'motion/react'
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from "@/components/ui/select"

import { useState } from "react"
import { HiOutlineCheck, HiOutlineClipboardCopy, HiOutlinePhone, HiOutlineMail } from 'react-icons/hi'
import { HiOutlineMapPin, HiOutlineArrowLongRight } from 'react-icons/hi2'


const services = [
  { label: "Landing Page", value: "uiux" },
  { label: "Web Development", value: "webdev" },
  { label: "E-Commerce", value: "ecommerce" },
]


const ContactItem = ({ icon: Icon, value, type, copied, onCopy }) => {
  const isCopied = copied === type

  return (
    <div className="flex items-center gap-4 text-base md:text-lg min-w-0">
      <Icon className="text-2xl text-accent shrink-0" />

      <button
        type="button"
        onClick={() => onCopy(value, type)}
        className="flex-1 min-w-0 text-left break-all hover:text-accent transition-colors cursor-pointer"
        title={`Copy ${type}`}
        aria-label={`Copy ${type}: ${value}`}
      >
        {value}
      </button>

      <button
        type="button"
        onClick={() => onCopy(value, type)}
        aria-label={`Copy ${type}`}
        title={isCopied ? "Copied successfully!" : `Copy ${type}`}
        className={`flex-1 min-w-0 text-left break-all cursor-pointer transition-colors ${isCopied ? "text-accent" : "hover:text-accent"
          }`}
      >
        {isCopied
          ? <HiOutlineCheck className="text-xl text-accent" />
          : <HiOutlineClipboardCopy className="text-xl" />
        }
      </button>
    </div>
  )
}

const Contact = () => {

  const [copied, setCopied] = useState(null);;

  const handleCopy = async (value, type) => {
    try {
      await navigator.clipboard.writeText(value)

      setCopied(type)

      setTimeout(() => {
        setCopied(null)
      }, 2000)
    } catch (error) {
      console.error("Failed to copy:", error)
    }
  }


  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" }
      }}
      className='h-screen flex items-center py-24 xl:py-0'
    >
      <div className='container mx-auto w-full h-full flex flex-col items-center xl:justify-center xl:overflow-hidden scrollbar scrollbar-thumb-accent scrollbar-track-accent/5 overflow-y-scroll xl:overflow-y-visible'>
        <div className='w-full'>
          <div className='flex flex-col xl:flex-row gap-6'>

            {/** Info Text */}
            <div className='flex-1 min-w-0 flex flex-col gap-12' >

              {/** text */}
              <div className='flex flex-col gap-5'>
                <h2 className='h2'>
                  Get in <span className='text-accent'>Touch</span>
                </h2>
                <p className='max-w-[460px]'>
                  I believe great technology starts with understanding people and their businesses.
                </p>
                <p className='max-w-[460px]'>
                  I help entrepreneurs turn ideas into modern digital solutions that make a difference.
                </p>
                <p className='max-w-[460px]'>
                  Have a project in mind? Let's make it happen.
                </p>
              </div>

              {/** Info */}
              <div className='flex flex-col gap-8 mb-6 xl:mb-0'>

                <ContactItem
                  icon={HiOutlinePhone}
                  value="+54 341 660 3357"
                  type="phone"
                  copied={copied}
                  onCopy={handleCopy}
                />

                <ContactItem
                  icon={HiOutlineMail}
                  value="gabrielacevedodev@gmail.com"
                  type="email"
                  copied={copied}
                  onCopy={handleCopy}
                />

                {/** Location */}
                <div className='flex items-center gap-4 text-lg'>
                  <HiOutlineMapPin className='text-2xl text-accent shrink-0' />
                  <span>Rosario, Argentina</span>
                </div>
              </div>
            </div>

            {/** Form */}
            <div className='flex-1'>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex flex-col gap-6 items-start"
              >
                {/** First and Last Name */}
                <div className='flex flex-col xl:flex-row gap-6 w-full'>
                  <div className='w-full'>
                    <Label htmlFor="firstname">
                      Firstname<span className='text-accent'>*</span>
                    </Label>
                    <Input
                      id="firstname"
                      name="firstname"
                      placeholder="First name"
                      required
                    />
                  </div>
                  <div className='w-full'>
                    <Label htmlFor="lastname">
                      Lastname<span className='text-accent'>*</span>
                    </Label>
                    <Input
                      id="lastname"
                      name="lastname"
                      placeholder="Last name"
                      required
                    />
                  </div>
                </div>
                {/** Email */}
                <div className='w-full'>
                  <Label htmlFor="email">
                    Email<span className='text-accent'>*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    placeholder="youremail@gmail.com"
                    required
                  />
                </div>
                {/** Select */}
                <div className='w-full'>
                  <Label htmlFor="service">I'm interested in<span className='text-accent'>*</span></Label>
                  <Select name="service" required items={services}>
                    <SelectTrigger
                      id="service"
                      className="w-full !h-12 bg-white/5 border-white/10 px-4">
                      <SelectValue placeholder="Choose here" />
                    </SelectTrigger>

                    <SelectContent className="bg-black border-white/20">
                      {services.map((service) => (
                        <SelectItem key={service.value} value={service.value}>
                          {service.label}
                        </SelectItem>
                      ))}

                    </SelectContent>
                  </Select>
                </div>
                {/** Textarea */}
                <div className='w-full'>
                  <Label htmlFor="message">
                    Messages<span className='text-accent'>*</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Write your message..."
                    className="min-h-[160px] bg-white/5 border-white/10 focus-visible:border-accent focus-visible:ring-accent focus-visible:ring-[1px] resize-none p-4 selection:bg-accent
                    placeholder:text-white/50"
                  />
                </div>
                {/** btn */}
                <button className='btn btn-lg btn-accent'>
                  <div className='flex items-center gap-3'>
                    <span className='font-medium'>Send Message</span>
                    <HiOutlineArrowLongRight />
                  </div>
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>

    </motion.section>
  )
}

export default Contact