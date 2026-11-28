import { useEffect, useState, type FormEvent } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "motion/react"
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  GraduationCap,
  Send,
  X,
} from "lucide-react"
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_GROUPS,
  type ExperienceItem,
} from "@/data/portfolio"
import { cn } from "@/lib/utils"
import { useModalScrollLock } from "@/lib/useModalScrollLock"

interface HeroSectionProps {
  onNavigate: (id: string) => void
}

const glassCard =
  "rounded-3xl border border-white/65 bg-white/65 backdrop-blur-xl shadow-[0_12px_40px_rgba(15,23,42,0.08)] dark:border-white/15 dark:bg-slate-900/65 dark:shadow-[0_12px_40px_rgba(0,0,0,0.45)]"

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center px-4 pt-20 pb-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={cn(
          "mx-auto max-w-4xl rounded-3xl border p-6 text-center backdrop-blur-md sm:p-8",
          "border-white/50 bg-white/30 shadow-[0_12px_40px_rgba(15,23,42,0.06)]",
          "dark:border-white/15 dark:bg-slate-900/35 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
        )}
      >
        <div className="mx-auto mb-6 flex w-fit items-center gap-3 rounded-full border border-white/60 bg-white/55 px-4 py-1.5 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-slate-800/65">
          <img
            src={PROFILE.avatar}
            alt={PROFILE.name}
            className="h-7 w-7 rounded-full object-cover ring-2 ring-sky-400/50"
          />
          <span className="text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
            {PROFILE.role}
          </span>
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">
          {PROFILE.firstName}{" "}
          <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-sky-300 dark:via-cyan-300 dark:to-indigo-300">
            {PROFILE.lastName}
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-800 sm:text-base dark:text-slate-100">
          {PROFILE.tagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {PROFILE.highlights.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/60 bg-white/55 px-3.5 py-1 font-mono text-xs font-medium text-slate-900 backdrop-blur-sm dark:border-white/15 dark:bg-white/10 dark:text-slate-100"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="cursor-pointer rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:scale-[1.02] hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            Featured Projects
          </button>
          <button
            type="button"
            onClick={() => onNavigate("experience")}
            className="cursor-pointer rounded-full border border-white/60 bg-white/60 px-6 py-3 text-sm font-semibold text-slate-900 backdrop-blur-md transition hover:bg-white/85 dark:border-white/20 dark:bg-slate-800/70 dark:text-white dark:hover:bg-slate-700"
          >
            Experience
          </button>
          <button
            type="button"
            onClick={() => onNavigate("contact")}
            className="cursor-pointer rounded-full border border-white/60 bg-white/45 px-6 py-3 text-sm font-semibold text-slate-900 backdrop-blur-md transition hover:bg-white/75 dark:border-white/15 dark:bg-slate-800/50 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            Get In Touch
          </button>
        </div>
      </motion.div>
    </section>
  )
}

export function ExperienceSection() {
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null)

  useModalScrollLock(Boolean(selectedExp))

  useEffect(() => {
    if (!selectedExp) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedExp(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [selectedExp])

  return (
    <section
      id="experience"
      className="relative mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-4 pt-16 pb-20"
    >
      <div className="mb-5 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
          Work Experience
        </h2>
      </div>

      {/* 2 cards per row: Zyrix & Syneriq on top, Infosys & MetaCraft below */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {EXPERIENCES.map((exp, idx) => (
          <motion.button
            key={`${exp.company}-${exp.period}`}
            type="button"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            whileHover={{ y: -4, scale: 1.01 }}
            onClick={() => setSelectedExp(exp)}
            className={cn(
              glassCard,
              "group flex cursor-pointer flex-col justify-between p-4 text-left transition-shadow hover:shadow-[0_18px_44px_rgba(15,23,42,0.14)] dark:hover:shadow-[0_18px_44px_rgba(0,0,0,0.55)]"
            )}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                      exp.badge === "Current"
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : "bg-sky-500/15 text-sky-700 dark:text-sky-300"
                    )}
                  >
                    {exp.badge}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {exp.period}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900 dark:group-hover:text-white" />
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-950 dark:text-white">
                {exp.company}
              </h3>
              <div className="mt-0.5 text-sm font-medium text-sky-700 dark:text-sky-300">
                {exp.role}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-900/10 pt-3 dark:border-white/10">
              {exp.impacts.map((impact) => (
                <span
                  key={impact}
                  className="rounded-lg bg-slate-900/5 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200"
                >
                  {impact}
                </span>
              ))}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Experience Detail Modal */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedExp && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedExp.role} at ${selectedExp.company}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedExp(null)}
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
                  {/* ── Sticky top: header ── */}
                  <div className="shrink-0 border-b border-slate-900/10 p-6 sm:p-8 pb-5 dark:border-white/10">
                    <button
                      type="button"
                      aria-label="Close modal"
                      onClick={() => setSelectedExp(null)}
                      className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-900/5 text-slate-700 transition hover:bg-slate-900/10 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/20"
                    >
                      <X className="h-4 w-4" />
                    </button>

                    <span className="inline-block rounded-full bg-sky-500/15 px-3 py-1 font-mono text-xs font-semibold text-sky-700 dark:text-sky-300">
                      {selectedExp.period} · {selectedExp.badge}
                    </span>

                    <h3 className="mt-3 text-2xl font-bold tracking-tight">
                      {selectedExp.role}
                    </h3>
                    <div className="text-sm font-semibold text-sky-700 dark:text-sky-300">
                      {selectedExp.company}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {selectedExp.impacts.map((impact) => (
                        <span
                          key={impact}
                          className="rounded-xl border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-800 dark:text-sky-200"
                        >
                          {impact}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* ── Scrollable middle: deliverables ── */}
                  <div className="no-scrollbar min-h-0 flex-1 overscroll-contain overflow-y-auto px-6 py-5 sm:px-8">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Key Engineering Deliverables
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {selectedExp.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* ── Sticky bottom: production stack ── */}
                  <div className="shrink-0 border-t border-slate-900/10 px-6 py-5 sm:px-8 dark:border-white/10">
                    <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Production Stack
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedExp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg bg-slate-900/5 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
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

export function SkillsSection() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-4">
      <div className="flex min-h-screen flex-col justify-center pt-16 pb-20">
        <div className="mb-5 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            Skills &amp; Expertise
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className={cn(glassCard, "p-4")}>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-950 dark:text-white">
                  {group.title}
                </h3>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {group.skills.length}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-900/5 bg-white/75 px-2.5 py-1 text-xs font-medium text-slate-800 dark:border-white/10 dark:bg-white/10 dark:text-slate-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education & Certifications on its own full-viewport frame */}
      <div className="flex min-h-screen flex-col justify-center pt-16 pb-20">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className={cn(glassCard, "p-5 sm:p-6 lg:col-span-7")}>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-950 dark:text-white">
              <GraduationCap className="h-5 w-5 text-sky-600 dark:text-sky-400" />
              Education
            </div>
            <div className="mt-3 space-y-3">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl border border-slate-900/5 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-bold text-slate-950 dark:text-white">
                      {edu.degree}
                    </h4>
                    <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-sky-700 dark:text-sky-300">
                      GPA {edu.gpa}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {edu.institution} · {edu.period}
                  </p>
                  {edu.note && (
                    <p className="mt-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                      {edu.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className={cn(glassCard, "p-5 sm:p-6 lg:col-span-5")}>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-950 dark:text-white">
              <Award className="h-5 w-5 text-sky-600 dark:text-sky-400" />
              Certifications &amp; Honors
            </div>
            <ul className="mt-3 space-y-2">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert}
                  className="flex items-center gap-3 rounded-2xl border border-slate-900/5 bg-white/60 p-3.5 text-sm font-medium text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [sendStatus, setSendStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSendStatus("sending")

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio inquiry from ${name}`,
          _template: "table",
        }),
      })
      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error("Form submission failed")
      }

      setSendStatus("sent")
      setName("")
      setEmail("")
      setMessage("")
    } catch {
      setSendStatus("error")
    }
  }

  return (
    <section
      id="contact"
      className="relative mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-4 pt-16 pb-20"
    >
      <div className="mb-5 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
          Let&apos;s Connect
        </h2>
      </div>

      <form
        onSubmit={handleSubmit}
        className={cn(glassCard, "mx-auto w-full max-w-xl space-y-3 p-5 sm:p-6")}
      >
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Name
          </label>
          <input
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-slate-900/10 bg-white/80 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-white/15 dark:bg-slate-800/80 dark:text-white"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Email
          </label>
          <input
            type="email"
            name="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-900/10 bg-white/80 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-white/15 dark:bg-slate-800/80 dark:text-white"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Message
          </label>
          <textarea
            name="message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message here..."
            className="w-full rounded-xl border border-slate-900/10 bg-white/80 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-white/15 dark:bg-slate-800/80 dark:text-white"
          />
        </div>
        <div className="flex justify-center">
          <button
            type="submit"
            disabled={sendStatus === "sending"}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-wait disabled:opacity-70 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            <Send className="h-4 w-4" />
            {sendStatus === "sending"
              ? "Sending..."
              : sendStatus === "sent"
                ? "Message Sent"
                : sendStatus === "error"
                  ? "Try Again"
                  : "Send Message"}
          </button>
        </div>
        <p aria-live="polite" className="text-center text-xs text-slate-600 dark:text-slate-300">
          {sendStatus === "sent" && "Thanks! Your message has been submitted."}
          {sendStatus === "error" && "We couldn't send your message. Please try again."}
        </p>
      </form>

      <footer className="mt-8 text-center text-xs font-medium text-slate-700/80 dark:text-slate-400">
        Designed &amp; Developed by {PROFILE.name}
      </footer>
    </section>
  )
}
