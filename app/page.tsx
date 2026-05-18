import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { SkillsSection } from "@/components/skills-section"
import { ProjectsSection } from "@/components/projects-section"
import { ActivitiesSection } from "@/components/activities-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen relative">
      {/* Grid Background */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, oklch(0.85 0.04 220 / 0.3) 1px, transparent 1px),
            linear-gradient(to bottom, oklch(0.85 0.04 220 / 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px",
        }}
      />

      <Header />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ActivitiesSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  )
}
