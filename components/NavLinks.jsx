"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/language/LanguageProvider";

const links = [
  { name: "home", path: "/" },
  { name: "about", path: "/about" },
  { name: "services", path: "/services" },
  { name: "work", path: "/work" },
  { name: "contact", path: "/contact" },
];

const NavLinks = ({ containerStyles }) => {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <ul className={containerStyles}>
      {links.map((link) => {
        const isActive = pathname === link.path;

        return (
          <li key={link.path}>
            <Link
              href={link.path}
              aria-current={isActive ? "page" : undefined}
              className={`block text-left text-xl uppercase font-medium transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                isActive
                  ? "text-accent underline decoration-accent decoration-2 underline-offset-8"
                  : "text-white"
              }`}
            >
              {t.nav[link.name]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default NavLinks;