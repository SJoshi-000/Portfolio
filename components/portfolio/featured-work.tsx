import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { BentoCard } from "./bento-card"
import { GithubIcon } from "./brand-icons"

const projects = [
  {
    title: "ATS Resume Checker",
    description:
      "Built an ATS analyzer that compares resumes with job descriptions, generates ATS scores, extracts keywords, and suggests improvements.",
    tech: ["React.js", "Node.js", "Express.js"],
    image: "/projects/ats-resume-checker.png",
    live: "https://resume-ats-checker-sj7.vercel.app/",
    github: "https://github.com/SJoshi-000",
  },
  {
    title: "Car Rental Web App",
    description:
      "A full-stack rental platform featuring booking, authentication, filtering, admin controls, and image uploads.",
    tech: ["React.js", "Tailwind CSS", "Node.js", "MongoDB", "JWT", "Cloudinary"],
    image: "/projects/car-rental.png",
    live: "https://car-rental-one-xi.vercel.app/",
    github: "https://github.com/SJoshi-000",
  },
]

export function FeaturedWork() {
  return (
    <section id="work" className="grid grid-cols-1 gap-3 md:grid-cols-12">
      <BentoCard className="md:col-span-12">
        <div className="flex flex-col gap-2 p-8 sm:flex-row sm:items-center sm:justify-between md:p-10">
          <h2 className="text-2xl font-bold italic tracking-tight md:text-3xl">
            FEATURED WORK
          </h2>
          <span className="text-xs text-muted-foreground">02 Projects</span>
        </div>
      </BentoCard>

      {projects.map((project, i) => (
        <BentoCard
          key={project.title}
          className="group md:col-span-6"
          delay={i * 0.08}
        >
          <div className="flex h-full min-h-[360px] flex-col sm:min-h-[400px]">
            <div className="relative min-h-[140px] w-full shrink-0 overflow-hidden rounded-t-[inherit] sm:min-h-[160px] md:h-[40%] md:min-h-[176px]">
              <Image
                src={project.image || "/placeholder.svg"}
                alt={`${project.title} preview`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card/70 to-transparent transition-opacity duration-500 group-hover:from-card/80" />
            </div>
            <div className="flex flex-1 flex-col gap-5 p-8 md:gap-6 md:p-10">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                  {project.title}
                </h3>
                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground hover:text-foreground"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} live demo`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground hover:text-foreground"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-muted-foreground transition-colors duration-300 group-hover:border-[#3a3a3a]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </BentoCard>
      ))}
    </section>
  )
}
