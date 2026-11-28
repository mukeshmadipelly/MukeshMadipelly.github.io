import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import gsap from "gsap"
import { Flip } from "gsap/Flip"
import { ArrowUpRight, ExternalLink, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { PROJECTS, type Project } from "@/data/portfolio"
import { cn } from "@/lib/utils"
import { useModalScrollLock } from "@/lib/useModalScrollLock"

gsap.registerPlugin(Flip)

export function ProjectsGallery() {
  const gridRef = useRef<HTMLDivElement>(null)
  const flipStateRef = useRef<Flip.FlipState | null>(null)

  // Slot order: index 0 is always the big active card (PROJECTS[0] on load/reload)
  const [slotOrder, setSlotOrder] = useState<string[]>(() => PROJECTS.map((p) => p.id))
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  useModalScrollLock(Boolean(selectedProject))

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [selectedProject])

  const handleTileClick = (project: Project, isActive: boolean) => {
    if (isActive) {
      setSelectedProject(project)
      return
    }
    if (!gridRef.current) return
    const items = gridRef.current.querySelectorAll<HTMLElement>(".flip-card-item")
    flipStateRef.current = Flip.getState(items)

    setSlotOrder((prev) => {
      const next = [...prev]
      const clickedIdx = next.indexOf(project.id)
      if (clickedIdx > 0) {
        const currentHero = next[0]
        next[0] = project.id
        next[clickedIdx] = currentHero
      }
      return next
    })
  }

  useLayoutEffect(() => {
    if (!flipStateRef.current) return
    const state = flipStateRef.current
    flipStateRef.current = null
    Flip.from(state, {
      duration: 0.4,
      absolute: true,
      ease: "power2.inOut",
      nested: true,
    })
  }, [slotOrder])

  return (
    <section
      id="projects"
      className="relative mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-4 pt-20 pb-24"
    >
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
          Featured Projects
        </h2>
      </div>

      <div ref={gridRef} className="flip-projects-grid relative">
        {slotOrder.map((id, slotIndex) => {
          const project = PROJECTS.find((p) => p.id === id)!
          const isActive = slotIndex === 0

          return (
            <div
              key={project.id}
              data-slot={slotIndex}
              onClick={() => handleTileClick(project, isActive)}
              className={cn(
                "flip-card-item group relative overflow-hidden rounded-2xl border backdrop-blur-xl transition-shadow duration-300",
                "border-white/75 bg-white/80 text-slate-900 shadow-[0_12px_32px_rgba(15,23,42,0.1)]",
                "dark:border-white/15 dark:bg-slate-900/80 dark:text-white dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)]",
                isActive
                  ? "cursor-pointer p-4 sm:p-5 hover:shadow-[0_18px_44px_rgba(15,23,42,0.16)]"
                  : "cursor-pointer px-3 py-2.5 hover:border-sky-400/60 hover:shadow-md"
              )}
            >
              {isActive ? (
                <div className="flex h-full flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-xl border border-black/5 sm:h-full sm:w-[44%] dark:border-white/10">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-slate-950/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between py-0.5 pr-1">
                    <div>
                      <h3 className="text-lg font-bold tracking-tight sm:text-xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                        {project.fullDescription}
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="rounded-lg bg-slate-900/5 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedProject(project)
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-slate-950 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                      >
                        View Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex h-full items-center gap-3">
                  <div className="h-full w-16 shrink-0 overflow-hidden rounded-lg border border-black/5 dark:border-white/10">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1 pr-1">
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                      {project.category}
                    </span>
                    <h4 className="mt-0.5 line-clamp-2 text-xs font-bold leading-snug">
                      {project.title}
                    </h4>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Project Detail Modal */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={selectedProject.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 8 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  onClick={(e) => e.stopPropagation()}
                  className={cn(
                    "relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border shadow-2xl backdrop-blur-2xl",
                    "border-white/70 bg-white/95 text-slate-900",
                    "dark:border-white/15 dark:bg-slate-900/95 dark:text-white"
                  )}
                >
                  {/* ── Sticky top: category and title ── */}
                  <div className="shrink-0 border-b border-slate-900/10 p-6 sm:p-8 pb-5 dark:border-white/10">
                    <button
                      type="button"
                      aria-label="Close modal"
                      onClick={() => setSelectedProject(null)}
                      className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-900/5 text-slate-700 transition hover:bg-slate-900/10 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/20"
                    >
                      <X className="h-4 w-4" />
                    </button>

                    <span className="inline-block rounded-full bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-700 dark:text-sky-300">
                      {selectedProject.category}
                      {selectedProject.period ? ` · ${selectedProject.period}` : ""}
                    </span>

                    <h3 className="mt-3 text-2xl font-bold tracking-tight">
                      {selectedProject.title}
                    </h3>

                  </div>

                  {/* ── Scrollable middle: highlights ── */}
                  <div className="no-scrollbar min-h-0 flex-1 overscroll-contain overflow-y-auto px-6 py-5 sm:px-8">
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {selectedProject.fullDescription}
                    </p>
                    <div className="mt-4 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        className="max-h-48 w-full object-cover"
                      />
                    </div>
                    <h4 className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Architecture &amp; Highlights
                    </h4>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {selectedProject.highlights.map((h) => (
                        <div
                          key={h.label}
                          className="rounded-2xl border border-slate-900/5 bg-slate-900/[0.03] p-3.5 dark:border-white/10 dark:bg-white/[0.04]"
                        >
                          <div className="text-xs font-bold text-slate-900 dark:text-white">
                            {h.label}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {h.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ── Sticky bottom: production stack + repo link ── */}
                  <div className="shrink-0 border-t border-slate-900/10 px-6 py-5 sm:px-8 dark:border-white/10">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-lg bg-slate-900/5 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                      >
                        Open Repository
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  )
}
