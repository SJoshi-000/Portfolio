"use client"

import { motion } from "framer-motion"
import type { MouseEvent } from "react"

const links = [
  { label: "ABOUT", href: "#about" },
  { label: "WORK", href: "#work" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CONTACT", href: "#contact" },
]

function handleNavClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith("#")) return

  event.preventDefault()
  const target = document.querySelector(href)
  target?.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col gap-4 rounded-[22px] border border-border bg-card px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 md:px-8"
    >
      <a
        href="#about"
        onClick={(event) => handleNavClick(event, "#about")}
        className="text-base font-semibold tracking-tight"
      >
        <span className="font-light text-muted-foreground">SHAURYA</span>
        <span className="text-foreground">JOSHI</span>
      </a>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium tracking-wide text-muted-foreground sm:gap-x-6 sm:text-xs md:gap-x-8 md:text-sm">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(event) => handleNavClick(event, link.href)}
            className="transition-colors duration-300 hover:text-foreground"
          >
            {link.label}
          </a>
        ))}
      </div>
    </motion.nav>
  )
}
