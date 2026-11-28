import { useEffect, useRef, useState } from "react"
import { FileText, Github, Linkedin, Mail, Moon, Sun } from "lucide-react"
import { Dock, DockCard, DockDivider } from "@/components/Dock"
import { PillNav, type NavItem } from "@/components/PillNav"
import { ProjectsGallery } from "@/components/ProjectsGallery"
import {
  ContactSection,
  ExperienceSection,
  HeroSection,
  SkillsSection,
} from "@/components/Sections"
import { VantaClouds } from "@/components/VantaClouds"
import { PROFILE } from "@/data/portfolio"

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
]

export function App() {
  const [isDark, setIsDark] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const isProgrammaticScroll = useRef(false)
  const scrollLockTimer = useRef<number | null>(null)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  // Track active section on scroll for the top PillNav (paused during programmatic smooth-scroll)
  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id)
    const onScroll = () => {
      if (isProgrammaticScroll.current) return
      const scrollY = window.scrollY + window.innerHeight * 0.35
      let current = "home"
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY
          if (top <= scrollY) {
            current = id
          }
        }
      }
      setActiveSection(current)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollToSection = (id: string) => {
    isProgrammaticScroll.current = true
    if (scrollLockTimer.current) window.clearTimeout(scrollLockTimer.current)
    scrollLockTimer.current = window.setTimeout(() => {
      isProgrammaticScroll.current = false
    }, 850)

    setActiveSection(id)
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-slate-100">
      <VantaClouds isDark={isDark} />

      <PillNav
        items={NAV_ITEMS}
        activeId={activeSection}
        onSelect={scrollToSection}
      />

      <main>
        <HeroSection onNavigate={scrollToSection} />
        <ExperienceSection />
        <ProjectsGallery />
        <SkillsSection />
        <ContactSection />
      </main>

      <footer className="fixed bottom-20 left-3 z-40 rounded-full border border-white/60 bg-white/70 px-3 py-1.5 text-[11px] font-medium text-slate-600 shadow-sm backdrop-blur-xl sm:bottom-4 sm:left-4 dark:border-white/15 dark:bg-slate-900/75 dark:text-slate-300">
        Made by <span className="font-semibold text-slate-800 dark:text-slate-100">Mukesh Madipelly</span>
      </footer>

      <Dock>
        <DockCard
          id="github"
          label="GitHub"
          href={PROFILE.socials.github}
          external
        >
          <Github className="h-5 w-5" />
        </DockCard>

        <DockCard
          id="linkedin"
          label="LinkedIn"
          href={PROFILE.socials.linkedin}
          external
        >
          <Linkedin className="h-5 w-5" />
        </DockCard>

        <DockCard id="email" label="Email" href={PROFILE.socials.email}>
          <Mail className="h-5 w-5" />
        </DockCard>

        <DockCard
          id="resume"
          label="Resume PDF"
          href={PROFILE.resumeUrl}
          external
        >
          <FileText className="h-5 w-5" />
        </DockCard>

        <DockDivider />

        <DockCard
          id="theme"
          label={isDark ? "Day Sky" : "Night Sky"}
          onClick={() => setIsDark((prev) => !prev)}
          active={isDark}
        >
          {isDark ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
        </DockCard>
      </Dock>
    </div>
  )
}

export default App
