import Logo from "@/components/Logo.jsx";


const Header = () => {
  return (
    <header className='2xl:hidden absolute z-40 left-0 top-0 right-0'>
        <div className='container mx-auto'>
            <div>
                {/** Logo */}
                <div>
                    <Logo />
                </div>
            </div>
        </div>
    </header>
  )
}

export default Header