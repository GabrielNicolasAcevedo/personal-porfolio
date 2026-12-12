import Logo from "./Logo";
import NavLinks from "./NavLinks";
import Socials from "./Socials";
import { CiMenuFries } from 'react-icons/ci'
import { MdFileDownload } from 'react-icons/md'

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
        <header className='xl:hidden bg-transparent px-6 flex items-center justify-between w-full h-16 absolute z-40 top-0 inset-x-0'>
            <div className='container mx-auto'>
                <div className="flex items-center py-6 justify-between">
                    {/** Logo */}
                    <Logo />
                    {/** Nav Mobile - (Sheet Component) */}
                    <Sheet>

                        <SheetTrigger className="cursor-pointer text-[30px] text-white">
                            <CiMenuFries />
                        </SheetTrigger>

                        <SheetContent className="bg-primary border-0 flex flex-col justify-between items-center pt-16 pb-20" side="left">
                            <SheetHeader>
                                <SheetTitle>
                                    <Logo />
                                </SheetTitle>

                                <SheetDescription className="sr-only">
                                    Navigation Menu
                                </SheetDescription>
                            </SheetHeader>
                            <NavLinks containerStyles="flex flex-col gap-8 max-w-[100px]" />
                            <div>
                                {/** Call to Action */}
                                <button className='btn btn-lg btn-tertiary mb-16'>
                                    <div className='flex items-center gap-3'>
                                        <span>Download CV</span>
                                        <MdFileDownload className='text-xl' />
                                    </div>
                                </button>
                                <Socials containerStyles="flex items-center justify-center gap-4" iconStyles="bg-accent text-white hover:bg-accent-hover transition w-[40px] h-[40px] text-[20px] flex items-center justify-center rounded-full cursor-pointer" />
                            </div>
                        </SheetContent>

                    </Sheet>
                </div>
            </div>
        </header>
    )
}

export default Header