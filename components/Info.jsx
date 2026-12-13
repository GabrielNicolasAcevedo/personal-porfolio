"use client";

import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineUser,
  HiOutlineLocationMarker,
} from 'react-icons/hi'

import { useLanguage } from "@/components/language/LanguageProvider";

const Info = () => {
  const { t } = useLanguage();

  const info = [
    {
      icon: HiOutlineUser,
      label: t.about.info.availability,
      value: t.about.info.openToOpportunities,
    },
    {
      icon: HiOutlineMail,
      label: t.about.info.email,
      value: "gabriel.acevedo.dev@gmail.com",
    },
    {
      icon: HiOutlinePhone,
      label: t.about.info.phone,
      value: "+54 341 660 3357",
    },
    {
      icon: HiOutlineLocationMarker,
      label: t.about.info.location,
      value: t.about.info.address,
    },
  ];
  return (
    <div className="grid w-full max-w-[600px] mx-auto grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 justify-items-center sm:justify-items-start">
      {info.map((item) => {
        const Icon = item.icon

        return (
          <div
            key={item.label}
            className="w-full max-w-[280px] flex items-start gap-4"
          >
            <Icon className="text-2xl mt-1 text-accent shrink-0" />

            <div className="min-w-0">
              <p className="text-lg font-semibold">{item.label}</p>
              <p className="break-words">{item.value}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default Info