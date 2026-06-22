import { BentoCard } from "./bento-card"
import { ContactForm } from "./contact-form"

const expertise = [
  {
    no: "01",
    title: "Full Stack Development",
    desc: "Building scalable frontend and backend systems using the MERN stack.",
  },
  {
    no: "02",
    title: "REST API Development",
    desc: "Secure and optimized backend APIs with robust authentication.",
  },
  {
    no: "03",
    title: "Database Design",
    desc: "Efficient schema architecture and optimized querying.",
  },
]

export function LowerSection() {
  return (
    <section id="contact" className="grid grid-cols-1 gap-3 md:grid-cols-12">
      {/* Expertise — tall left */}
      <BentoCard className="md:col-span-4 md:row-span-2" delay={0.05}>
        <div className="flex h-full flex-col p-8 md:p-10">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            EXPERTISE
          </h2>
          <div className="mt-6 flex flex-col gap-6">
            {expertise.map((item) => (
              <div key={item.no}>
                <h3 className="flex items-center gap-2 text-base font-semibold">
                  <span className="text-muted-foreground">{item.no}</span>
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </BentoCard>

      {/* Availability — middle top */}
      <BentoCard className="md:col-span-4" delay={0.1}>
        <div className="flex h-full min-h-[72px] items-center gap-3 p-8 md:p-10">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
          </span>
          <span className="text-sm font-semibold tracking-wide">
            AVAILABLE FOR WORK
          </span>
        </div>
      </BentoCard>

      {/* Motivation — tall right */}
      <BentoCard className="md:col-span-4 md:row-span-2" delay={0.15}>
        <div className="flex h-full flex-col p-8 md:p-10">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            MOTIVATION
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Driven by curiosity and a passion for building impactful digital
            products. Focused on improving systems, solving complex problems,
            and creating scalable applications that hold up in the real world.
          </p>
          <p className="mt-auto pt-6 font-serif text-xl italic text-foreground md:pt-8 md:text-2xl">
            Shaurya Joshi
          </p>
        </div>
      </BentoCard>

      {/* Contact form — middle bottom */}
      <BentoCard className="md:col-span-4" noHover delay={0.2}>
        <ContactForm />
      </BentoCard>
    </section>
  )
}
