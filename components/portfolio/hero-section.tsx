import Image from "next/image"
import { ArrowUpRight, MapPin } from "lucide-react"
import { BentoCard } from "./bento-card"

const experience = [
  {
    role: "Full Stack Developer Intern",
    company: "Digital Whooper",
    period: "Feb 2026 – May 2026",
    points: [
      "Built responsive frontend components using React.js and Tailwind CSS",
      "Developed secure backend APIs using Node.js and Express.js",
      "Integrated MongoDB schemas for scalable data models",
      "Improved API response times by 25%",
    ],
  },
]

export function HeroSection() {
  return (
    <section id="about" className="grid grid-cols-1 gap-3 md:grid-cols-12">
      {/* Name card — largest */}
      <BentoCard className="md:col-span-5" delay={0.05}>
        <div className="flex h-full min-h-[280px] flex-col justify-between p-8 md:min-h-[360px] md:p-10">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            Jaipur, Rajasthan
          </span>
          <div>
            <h1 className="text-balance text-[2.7rem] font-bold leading-[0.92] tracking-tight md:text-[4.05rem]">
              SHAURYA
              <br />
              JOSHI
            </h1>
            <p className="mt-5 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground md:mt-6">
              Building scalable web applications with clean UI and efficient
              backend systems.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="/shaurya-joshi-resume.pdf"
                download
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-colors duration-300 hover:border-foreground hover:bg-secondary sm:w-auto"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity duration-300 hover:opacity-90 sm:w-auto"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </BentoCard>

      {/* Portrait */}
      <BentoCard className="md:col-span-3" delay={0.1}>
        <div className="relative h-full min-h-[220px] w-full sm:min-h-[260px]">
          <Image
            src="/avatar.png"
            alt="Portrait of Shaurya Joshi"
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover object-center"
            priority
          />
        </div>
      </BentoCard>

      {/* Experience — tall, spans two rows */}
      <BentoCard id="experience" className="md:col-span-4 md:row-span-2" delay={0.15}>
        <div className="flex h-full flex-col p-8 md:p-10">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            EXPERIENCE
          </h2>
          <div className="mt-6 flex flex-col gap-6">
            {experience.map((job) => (
              <div key={job.company}>
                <h3 className="text-base font-semibold">{job.role}</h3>
                <p className="mt-0.5 text-sm italic text-muted-foreground">
                  {job.company}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {job.period}
                </p>
                <ul className="mt-3 flex flex-col gap-2">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </BentoCard>

      {/* About */}
      <BentoCard className="md:col-span-4" delay={0.2}>
        <div className="h-full p-8 md:p-10">
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="text-foreground">Full Stack Developer</span>{" "}
            specializing in MERN stack development with hands-on experience
            building scalable web applications. Skilled in REST APIs,
            authentication systems, database design, performance optimization,
            and Data Structures. Focused on building efficient, scalable, and
            clean real-world solutions.
          </p>
        </div>
      </BentoCard>

      {/* Email me */}
      <BentoCard className="md:col-span-4" delay={0.25}>
        <a
          href="mailto:joshishaurya000@gmail.com"
          className="group flex h-full min-h-[160px] flex-col justify-between p-8 md:min-h-[180px] md:p-10"
        >
          <div className="flex items-start justify-between">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Wanna get
              <br />
              in touch?
            </p>
            <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
          </div>
          <span className="text-2xl font-bold tracking-tight md:text-4xl">
            EMAIL ME
          </span>
        </a>
      </BentoCard>
    </section>
  )
}
