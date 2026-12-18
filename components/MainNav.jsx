
"use client"

import NavLinks from "./NavLinks"
import Logo from "./Logo"
import { MdFileDownload } from "react-icons/md"
import LanguageSwitcher from "@/components/language/LanguageSwitcher"
import { useLanguage } from "@/components/language/LanguageProvider"

const MainNav = () => {
  const { language, t } = useLanguage()

  const cvFile =
    language === "es"
      ? "/Gabriel_Acevedo_CV_ES.pdf"
      : "/Gabriel_Acevedo_CV_EN.pdf"

  return (
    <nav className="w-full h-full pt-16">
      <div className="flex flex-col h-full items-center justify-between">
        <Logo />

        <LanguageSwitcher />

        <NavLinks containerStyles="flex flex-col gap-6" />

        {/** Download CV */}
        <a
          href={cvFile}
          download
          className="btn btn-lg btn-tertiary mb-16"
        >
          <div className="flex items-center gap-3">
            <span>{t.work.navigation.downloadCV}</span>
            <MdFileDownload className="text-xl" />
          </div>
        </a>
      </div>
    </nav>
  )
}

export default MainNav
