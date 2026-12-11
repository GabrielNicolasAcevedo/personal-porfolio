import React from 'react'
import NavLinks from "./NavLinks"

const MainNav = () => {
  return (
    <nav className='ml-5 mt-10'>
      <NavLinks containerStyles="flex flex-col gap-6 w-[100px]" />
    </nav>
  )
}

export default MainNav