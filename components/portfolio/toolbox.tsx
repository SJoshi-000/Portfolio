"use client"

import { motion } from "framer-motion"
import {
  siReact,
  siJavascript,
  siNodedotjs,
  siMongodb,
  siTailwindcss,
  siGit,
  siPostman,
  siCplusplus,
  siExpress,
  siJsonwebtokens,
} from "simple-icons"
import { BentoCard } from "./bento-card"

const tools = [
  { name: "React", icon: siReact },
  { name: "JavaScript", icon: siJavascript },
  { name: "Node.js", icon: siNodedotjs },
  { name: "MongoDB", icon: siMongodb },
  { name: "Tailwind CSS", icon: siTailwindcss },
  { name: "Git", icon: siGit },
  { name: "Postman", icon: siPostman },
  { name: "C++", icon: siCplusplus },
  { name: "Express", icon: siExpress },
  { name: "JWT", icon: siJsonwebtokens },
]

export function Toolbox() {
  return (
    <BentoCard className="w-full">
      <div className="p-8 md:p-10">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">TOOLBOX</h2>
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 md:grid-cols-5 lg:grid-cols-10">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              whileHover={{ scale: 1.05 }}
              className="flex min-w-0 flex-col items-center gap-1.5 rounded-2xl border border-border bg-secondary p-3 transition-colors duration-300 hover:border-[#3a3a3a] sm:gap-2 sm:p-4"
              title={tool.name}
            >
              <svg
                role="img"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 shrink-0 fill-foreground sm:h-7 sm:w-7"
                aria-label={`${tool.name} logo`}
              >
                <path d={tool.icon.path} />
              </svg>
              <span className="w-full truncate text-center text-[10px] text-muted-foreground sm:text-[11px]">
                {tool.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </BentoCard>
  )
}
