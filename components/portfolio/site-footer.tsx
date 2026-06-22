import { Mail } from "lucide-react"
import { BentoCard } from "./bento-card"
import { GithubIcon, LinkedinIcon } from "./brand-icons"

const socials = [
  { label: "GitHub", href: "https://github.com/SJoshi-000", icon: GithubIcon },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shaurya-joshi33",
    icon: LinkedinIcon,
  },
  { label: "Email", href: "mailto:joshishaurya000@gmail.com", icon: Mail },
]

export function SiteFooter() {
  return (
    <BentoCard className="w-full" noHover>
      <div className="flex flex-col items-center justify-between gap-4 p-6 sm:flex-row md:px-8 md:py-6">
        <p className="text-xs text-muted-foreground">
          © 2026 Shaurya Joshi. All Rights Reserved.
        </p>
        <div className="flex items-center gap-3">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
            >
              <social.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </BentoCard>
  )
}
