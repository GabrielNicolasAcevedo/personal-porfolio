import Logo from "./Logo";
import NavLinks from "./NavLinks";
import Socials from "./Socials";
import { CiMenuFries } from 'react-icons/ci'
import { MdFileDownload } from 'react-icons/md'
import LanguageSwitcher from "@/components/language/LanguageSwitcher";

import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger
} from "@/components/ui/sheet.tsx";



const Header = () => {
    return (
        <header className='relative z-40 mt-3 flex h-12 w-full shrink-0 items-center justify-between bg-transparent px-2 xl:hidden'>
            <div className="flex w-full items-center justify-between">
                {/** Logo */}
                <Logo />

                <div className="flex items-center gap-4">
                    <LanguageSwitcher/>
                    {/** Nav Mobile - (Sheet Component) */}
                    <Sheet>

                        <SheetTrigger
                            aria-label="Open navigation menu"
                            className="inline-flex h-12 w-12 cursor-pointer items-center justify-center text-white transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                        >
                            <CiMenuFries className="text-[40px]" />
                        </SheetTrigger>

                        <SheetContent className="flex flex-col items-start justify-between border-0 bg-primary px-6 pt-16 pb-12" side="left">
                            <SheetHeader className="w-full items-start p-0">
                                <SheetTitle>
                                    <Logo />
                                </SheetTitle>

                                <SheetDescription className="sr-only">
                                    Navigation Menu
                                </SheetDescription>
                            </SheetHeader>
                            <NavLinks containerStyles="flex w-full flex-col items-start gap-6" />
                            <div className="w-full">
                                {/** Call to Action */}
                                <button className='btn btn-lg btn-tertiary mb-16'>
                                    <div className='flex items-center gap-3'>
                                        <span>Download CV</span>
                                        <MdFileDownload className='text-xl' />
                                    </div>
                                </button>
                                <Socials containerStyles="flex items-center justify-start gap-4" iconStyles="bg-accent text-white hover:bg-accent-hover transition w-[40px] h-[40px] text-[20px] flex items-center justify-center rounded-full cursor-pointer" />
                            </div>
                        </SheetContent>

                    </Sheet>
                </div>
            </div>
        </header>
    )
}

export default Header