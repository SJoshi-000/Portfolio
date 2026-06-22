"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface BentoCardProps {
  children: ReactNode
  className?: string
  id?: string
  /** disable the hover scale effect (useful for cards containing form inputs) */
  noHover?: boolean
  delay?: number
}

export function BentoCard({
  children,
  className,
  id,
  noHover,
  delay = 0,
}: BentoCardProps) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98], delay }}
      whileHover={
        noHover
          ? undefined
          : { scale: 1.012, transition: { duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] } }
      }
      className={cn(
        "relative overflow-hidden rounded-[22px] border border-border bg-card",
        "transition-[border-color,box-shadow] duration-500 ease-out hover:border-[#3a3a3a]",
        className,
      )}
    >
      {children}
    </motion.div>
  )
}
