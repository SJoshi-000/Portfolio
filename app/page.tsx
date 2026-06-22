import { Navbar } from "@/components/portfolio/navbar"
import { HeroSection } from "@/components/portfolio/hero-section"
import { FeaturedWork } from "@/components/portfolio/featured-work"
import { Toolbox } from "@/components/portfolio/toolbox"
import { LowerSection } from "@/components/portfolio/lower-section"
import { SiteFooter } from "@/components/portfolio/site-footer"

export default function Page() {
  return (
    <main className="mx-auto max-w-[1180px] px-4 py-4 sm:px-5 md:px-4 md:py-4">
      <div className="flex flex-col gap-3 sm:gap-4">
        <Navbar />
        <HeroSection />
        <FeaturedWork />
        <Toolbox />
        <LowerSection />
        <SiteFooter />
      </div>
    </main>
  )
}
