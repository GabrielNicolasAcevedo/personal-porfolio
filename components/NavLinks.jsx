"use client"

import { li } from 'motion/react-client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const links = [
  {
    name: "home",
    path: "/",
  },
  {
    name: "about",
    path: "/about",
  },
  {
    name: "services",
    path: "/services",
  },
  {
    name: "work",
    path: "/work",
  },
  {
    name: "contact",
    path: "/contact",
  },
]

const NavLinks = ({ containerStyles }) => {
  const pathname = usePathname(); 
  return (
    <ul className={containerStyles}>
      {links.map((link, index) => {
      
      // Determine if the current link matcher the active route
      const isActive = pathname === link.path;
      
      // Calculate the number of characters in the link name
      const charLength = link.name.length;

      // Set the line based on character length
      const lineWidth = charLength > 5 ? "after:w-[120%]" : "after:w-[90%]";

        return (
          <li key={index} >

          <Link 
          href={link.path} 
          
          className={`relative text-lg uppercase font-bold text-white ${
            isActive && 
            `after:content-[''] after:block after:absolute after:left-0 after:top-1/2 ${lineWidth} after:bg-accent after:h-[4px] after:-translate-y-1/2 after:z-0`
          }`}>
            <span className='relative z-10'>{link.name}</span>
            
          </Link>
          </li>
        )
      })}
    </ul>
  )
}

export default NavLinks