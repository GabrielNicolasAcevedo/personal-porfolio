"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'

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

        return (
          <Link
            key={index}
            href={link.path}
            aria-current={isActive ? "page" : undefined}
            className={`block text-left text-3xl uppercase font-medium transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${isActive ? "text-accent underline decoration-accent decoration-2 underline-offset-8" : "text-white"}`}>
            {link.name}
          </Link>
        )
      })}
    </ul>
  )
}

export default NavLinks