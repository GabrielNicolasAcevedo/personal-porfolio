import NavLinks from "./NavLinks"
import Logo from "./Logo"
import { MdFileDownload } from 'react-icons/md'
import LanguageSwitcher from "@/components/language/LanguageSwitcher";


const MainNav = () => {
  return (
    <nav className="w-full h-full pt-16" >
      <div className="flex flex-col h-full items-center justify-between">
        <Logo />
        <LanguageSwitcher />

        <NavLinks containerStyles="flex flex-col gap-6" />
        {/** Call to Action */}
        <a
          href="@/public/Gabriel_Acevedo_CV.pdf"
          download="@/public/Gabriel_Acevedo_CV.pdf"
          className='btn btn-lg btn-tertiary mb-16'>
          <div className='flex items-center gap-3'>
            <span>Download CV</span>
            <MdFileDownload className='text-xl' />
          </div>
        </a>
      </div>
    </nav>
  )
}

export default MainNav