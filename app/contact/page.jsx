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

import { useLanguage } from "@/components/language/LanguageProvider";

const services = [
  { label: "Landing Page", value: "uiux" },
  { label: "Web Development", value: "webdev" },
  { label: "E-Commerce", value: "ecommerce" },
]


const ContactItem = ({
  icon: Icon,
  value,
  type,
  copied,
  onCopy,
  copyLabel,
  copiedLabel,
}) => {
  const isCopied = copied === type;

  return (
    <div className="flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:gap-4 sm:p-4">
      <Icon className="shrink-0 text-xl text-accent sm:text-2xl" />

      <button
        type="button"
        onClick={() => onCopy(value, type)}
        className="min-w-0 flex-1 cursor-pointer break-all text-left text-sm transition-colors hover:text-accent sm:text-base"
        title={copyLabel}
        aria-label={`${copyLabel}: ${value}`}
      >
        {value}
      </button>

      <button
        type="button"
        onClick={() => onCopy(value, type)}
        aria-label={copyLabel}
        title={isCopied ? copiedLabel : copyLabel}
        className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/10 transition-colors ${isCopied ? "text-accent" : "hover:border-accent hover:text-accent"
          }`}
      >
        {isCopied
          ? <HiOutlineCheck className="text-xl text-accent" />
          : <HiOutlineClipboardCopy className="text-xl" />
        }
      </button>
    </div>
  );
};

const Contact = () => {

  const { t } = useLanguage();

  const services = [
    { label: t.contact.services.uiux, value: "uiux" },
    { label: t.contact.services.webdev, value: "webdev" },
    { label: t.contact.services.ecommerce, value: "ecommerce" },
  ];

  const [copied, setCopied] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    type: "",
    message: "",
  });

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitStatus({ type: "", message: "" });

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(t.contact.form.error);
      }

      setSubmitStatus({
        type: "success",
        message: t.contact.form.success,
      });

      form.reset();
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: t.contact.form.error,
      });
    } finally {
      setIsSubmitting(false);
    }
  };


  return (


    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" }
      }}
      className="min-h-0 flex-1 overflow-visible px-2 py-6 sm:px-5 sm:py-8 xl:overflow-x-hidden xl:overflow-y-auto xl:px-0"
    >
      <div className="mx-auto flex min-h-full w-full max-w-[1120px] items-center">
        <div className="grid w-full grid-cols-1 items-start gap-8 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:items-center xl:gap-12">

          {/** Info Text */}
          <div className="flex min-w-0 flex-col gap-8 text-center sm:items-start sm:text-left xl:gap-10">

            {/** text */}
            <div className="mx-auto flex max-w-[480px] flex-col gap-4 sm:mx-0">
              <h2 className='h2'>
                {t.contact.heading.first}{" "}
                <span className='text-accent'>
                  {t.contact.heading.highlight}
                </span>
              </h2>

              {t.contact.description.map((paragraph, index) => (
                <p key={index} className="max-w-[460px]">
                  {paragraph}
                </p>
              ))}
            </div>

            {/** Info */}
            <div className="mx-auto grid w-full max-w-[460px] grid-cols-1 gap-3 sm:mx-0">

              <ContactItem
                icon={HiOutlinePhone}
                value="+54 341 660 3357"
                type="phone"
                copied={copied}
                onCopy={handleCopy}
                copyLabel={t.contact.copy.phone}
                copiedLabel={t.contact.copy.copied}
              />

              <ContactItem
                icon={HiOutlineMail}
                value="gabrielacevedodev@gmail.com"
                type="email"
                copied={copied}
                onCopy={handleCopy}
                copyLabel={t.contact.copy.email}
                copiedLabel={t.contact.copy.copied}
              />

              {/** Location */}
              <div className="flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm sm:gap-4 sm:p-4 sm:text-base">
                <HiOutlineMapPin className="shrink-0 text-xl text-accent sm:text-2xl" />
                <span className="min-w-0 break-words">
                  {t.contact.location}
                </span>
              </div>
            </div>
          </div>

          {/** Form */}
          <div className="mx-auto w-full max-w-[640px] xl:mx-0">
            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:gap-6 sm:p-7"
            >


              {/** First and Last Name */}
              <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
                <div className='w-full'>
                  <Label htmlFor="firstname">
                    {t.contact.form.firstname}<span className='text-accent'>*</span>
                  </Label>
                  <Input
                    id="firstname"
                    name="firstname"
                    placeholder={t.contact.form.firstname}
                    required
                  />
                </div>
                <div className='w-full'>
                  <Label htmlFor="lastname">
                    {t.contact.form.lastname}
                    <span className='text-accent'>*</span>
                  </Label>
                  <Input
                    id="lastname"
                    name="lastname"
                    placeholder={t.contact.form.lastname}
                    required
                  />
                </div>
              </div>
              {/** Email */}
              <div className='w-full'>
                <Label htmlFor="email">
                  {t.contact.form.email}
                  <span className='text-accent'>*</span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder={t.contact.form.emailPlaceholder}
                  required
                />
              </div>
              {/** Select */}
              <div className='w-full'>
                <Label htmlFor="service">
                  {t.contact.form.service}
                  <span className='text-accent'>*</span></Label>
                <Select name="service" required items={services}>
                  <SelectTrigger
                    id="service"
                    className="w-full !h-12 bg-white/5 border-white/10 px-4">
                    <SelectValue placeholder={t.contact.form.choose} />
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
                  {t.contact.form.message}
                  <span className='text-accent'>*</span>
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder={t.contact.form.messagePlaceholder}
                  required
                  className="min-h-[160px] resize-none border-white/10 bg-white/5 p-4 selection:bg-accent placeholder:text-white/50 focus-visible:border-accent focus-visible:ring-1 focus-visible:ring-accent"
                />
              </div>
              {/** btn */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-lg btn-accent w-full sm:w-fit disabled:cursor-not-allowed disabled:opacity-60"
              >
                <div className="flex items-center gap-3">
                  <span className="font-medium">
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </span>

                  {!isSubmitting && <HiOutlineArrowLongRight />}
                </div>
              </button>
              {submitStatus.message && (
                <span className="font-medium">
                  {isSubmitting ? t.contact.form.sending : t.contact.form.send}
                </span>
              )}


            </form>
          </div>
        </div>
      </div>

    </motion.section>
  )
}

export default Contact