import { useEffect, useRef, useState, type FormEvent } from "react"
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Plus,
  Sun,
  X,
} from "lucide-react"
import { PointCloud } from "./components/PointCloud"
import {
  PROFILE,
  PROJECTS,
  EXPERIENCES,
  SKILL_GROUPS,
  EDUCATION,
  CERTIFICATIONS,
  type Project,
} from "./data/portfolio"
import { useModalScrollLock } from "./lib/useModalScrollLock"

const sections = ["Home", "Experience", "Projects", "Skills", "Contact"]

function Header({ light, toggle }: { light: boolean; toggle: () => void }) {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (open) document.querySelector<HTMLAnchorElement>("#nav a")?.focus()
  }, [open])
  const [active, setActive] = useState("Home")
  useEffect(() => {
    function track() {
      const current = sections.filter(
        (s) =>
          document.getElementById(s.toLowerCase())!.getBoundingClientRect()
            .top <=
          innerHeight * 0.3,
      )
      setActive(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2
          ? "Contact"
          : current[current.length - 1] || "Home",
      )
    }
    track()
    window.addEventListener("scroll", track)
    return () => window.removeEventListener("scroll", track)
  }, [])
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false)
          menu.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="wrap bar">
        <a
          href="#home"
          aria-label="Mukesh Madipelly home"
          onClick={() => setOpen(false)}
        >
          <svg
            className="mark"
            viewBox="0 0 62 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinejoin="miter"
          >
            <path d="M3 29 9 5 17 22 31 5 26 29 M26 29 31 5 39 22 54 5 49 29" />
            <circle cx="59" cy="26" r="3" fill="var(--accent)" stroke="none" />
          </svg>
        </a>
        <nav id="nav" className={open ? "open" : ""}>
          {sections.map((s) => (
            <a
              key={s}
              aria-current={active === s ? "location" : undefined}
              href={"#" + s.toLowerCase()}
              onClick={() => setOpen(false)}
            >
              {s}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            onClick={toggle}
            aria-label={light ? "Dark mode" : "Light mode"}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <a className="btn resume" href={PROFILE.resumeUrl} download>
            Resume <Download />
          </a>
          <button
            ref={menu}
            className="menu"
            aria-label="Menu"
            aria-controls="nav"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function Socials() {
  return (
    <div className="social">
      <a href={PROFILE.socials.github} aria-label="GitHub">
        <Github />
      </a>
      <a href={PROFILE.socials.linkedin} aria-label="LinkedIn">
        <Linkedin />
      </a>
      <a href={PROFILE.socials.email} aria-label="Email">
        <Mail />
      </a>
      <a href={PROFILE.socials.instagram} aria-label="Instagram">
        <Instagram />
      </a>
    </div>
  )
}

function ProjectDetail({
  project,
  close,
}: {
  project: Project
  close: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [mediaMode, setMediaMode] = useState<"video" | "mockup" | "screenshot">(
    project.video ? "video" : "mockup",
  )
  useModalScrollLock(true)
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={dialog}
      onCancel={close}
      aria-labelledby="title"
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div className="project-bar">
        <small>{project.category} {project.period}</small>
        <button className="close" aria-label="Close project" onClick={close}>
          <X />
        </button>
      </div>
      <article tabIndex={0} aria-label="Project details">
        <h3 id="title">{project.title}</h3>
        <p>{project.fullDescription}</p>
        {mediaMode === "video" && project.video ? (
          <video
            controls
            playsInline
            preload="metadata"
            src={project.video}
            aria-label={project.title + " demo video"}
          />
        ) : (
          <img
            src={mediaMode === "screenshot" && project.screenshot ? project.screenshot : project.image}
            alt={mediaMode === "screenshot" ? project.title + " interface" : project.scene}
          />
        )}
        <div className="image-caption">
          <span>
            {mediaMode === "video"
              ? "Demo video"
              : mediaMode === "screenshot"
                ? "App screenshot"
                : "Interface mockup · Sample data"}
          </span>
          {(project.video || project.screenshot) && (
            <div className="caption-actions">
              {project.video && mediaMode !== "video" && (
                <button onClick={() => setMediaMode("video")}>
                  Watch demo video
                </button>
              )}
              {mediaMode !== "mockup" && (
                <button onClick={() => setMediaMode("mockup")}>
                  Show mockup
                </button>
              )}
              {project.screenshot && mediaMode !== "screenshot" && (
                <button onClick={() => setMediaMode("screenshot")}>
                  View app screenshot
                </button>
              )}
            </div>
          )}
        </div>
        {project.highlights.map((h) => (
          <p key={h.label}>
            <strong>{h.label}</strong>
            <br />
            {h.detail}
          </p>
        ))}
        <p>{project.tech.join(" · ")}</p>
        <a className="btn primary" href={project.repoUrl}>
          View on GitHub <ArrowUpRight />
        </a>
      </article>
    </dialog>
  )
}

function Projects() {
  const [selected, select] = useState<Project>()
  const [preview, show] = useState(PROJECTS[0])
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="split">
        <button
          className="preview"
          aria-label={"Open " + preview.title}
          onClick={() => select(preview)}
        >
          <img key={preview.id} loading="lazy" src={preview.image} alt="" />
          <span>{preview.tech.join(" · ")}</span>
        </button>
        <div>
          {PROJECTS.map((p) => (
            <button
              key={p.id}
              className="project"
              onFocus={() => show(p)}
              onMouseEnter={() => show(p)}
              onClick={() => select(p)}
            >
              <img
                className="thumbnail"
                src={p.image}
                srcSet={`${p.image.replace(".webp", "-small.webp")} 288w, ${p.image} 1200w`}
                sizes="(max-width: 600px) 88vw, (max-width: 840px) 22vw, 120px"
                width="288"
                height="192"
                loading="lazy"
                alt=""
              />
              <span>
                <strong>{p.title}</strong>
                {p.shortDescription}
              </span>
              <ArrowUpRight />
            </button>
          ))}
        </div>
      </div>
      {selected && (
        <ProjectDetail project={selected} close={() => select(undefined)} />
      )}
    </section>
  )
}

function Contact() {
  const [status, set] = useState("idle")
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fields = Object.fromEntries(new FormData(form))
    set("sending")
    try {
      const res = await fetch("https://formsubmit.co/ajax/" + PROFILE.email, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...fields,
          _subject: "Portfolio inquiry from " + fields.name,
          _template: "table",
        }),
        signal: AbortSignal.timeout(15000),
      })
      if (!res.ok || String((await res.json()).success) !== "true")
        throw Error()
      form.reset()
      set("sent")
    } catch {
      set("error")
    }
  }
  return (
    <section id="contact" className="split">
      <div>
        <img
          className="portrait"
          src={PROFILE.avatar}
          alt={PROFILE.name}
          loading="lazy"
        />
        <h2>Get in touch</h2>
        <a className="email" href={PROFILE.socials.email}>
          {PROFILE.email} <ArrowUpRight />
        </a>
        <Socials />
      </div>
      <form
        onSubmit={submit}
        onChange={() => {
          if (status !== "sending") set("idle")
        }}
      >
        <label>
          Name
          <input required name="name" autoComplete="name" />
        </label>
        <label>
          Email
          <input required name="email" type="email" autoComplete="email" />
        </label>
        <label>
          Message
          <textarea name="message" rows={4} required />
        </label>
        <button className="btn primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"} <ArrowUpRight />
        </button>
        <p role="status">
          {status === "sent"
            ? "Message sent. Thank you."
            : status === "error"
              ? "Couldn’t send your message. Try again or email me directly."
              : ""}
        </p>
      </form>
    </section>
  )
}

export function App() {
  const [light, setLight] = useState(() => {
    try {
      return localStorage.getItem("theme") !== "dark"
    } catch {
      return true
    }
  })
  function toggle() {
    try {
      localStorage.theme = light ? "dark" : "light"
    } catch {
      /* Storage may be disabled. */
    }
    setLight(!light)
  }
  const [first, last] = PROFILE.name.split(" ")
  return (
    <div className={light ? "site light" : "site"} id="home">
      <Header light={light} toggle={toggle} />
      <main className="wrap">
        <div className="hero">
          <div className="intro">
            <div className="role">
              {EXPERIENCES[0].role} at {EXPERIENCES[0].company}
            </div>
            <h1>
              {first}
              <br />
              {last}
              <span>.</span>
            </h1>
            <p>{PROFILE.tagline}</p>
            <div className="actions">
              <a href="#projects" className="btn primary">
                View projects <ArrowDownRight />
              </a>
              <a href="#contact" className="btn">
                Get in touch <ArrowUpRight />
              </a>
            </div>
            <div className="meta">
              <Socials />
              <span>
                <MapPin />
                {PROFILE.location}
              </span>
            </div>
          </div>
          <PointCloud light={light} />
        </div>
        <section id="experience">
          <h2>Experience</h2>
          {EXPERIENCES.map((job) => (
            <details key={job.company}>
              <summary>
                <small>{job.period}</small>
                <div>
                  <h3>{job.company}</h3>
                  {job.role}
                </div>
                <Plus />
              </summary>
              <div className="job">
                <strong>{job.impacts.join(" · ")}</strong>
                <ul>
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <p>{job.stack.join(" · ")}</p>
              </div>
            </details>
          ))}
        </section>
        <Projects />
        <section id="skills">
          <h2>Skills</h2>
          {SKILL_GROUPS.map((g) => (
            <div className="group" key={g.title}>
              <strong>{g.title}</strong>
              <div>{g.skills.join("  ·  ")}</div>
            </div>
          ))}
        </section>
        <section className="split">
          <div>
            <h2>Education</h2>
            {EDUCATION.map((d) => (
              <article key={d.degree}>
                <small>
                  {d.period} · GPA {d.gpa}
                </small>
                <strong>{d.degree}</strong>
                {d.institution}
              </article>
            ))}
          </div>
          <div>
            <h2>Credentials</h2>
            {CERTIFICATIONS.map((c) => (
              <article key={c}>{c}</article>
            ))}
          </div>
        </section>
        <Contact />
      </main>
      <footer className="wrap">
        © {new Date().getFullYear()} {PROFILE.name}
        <a href="#home">
          Back to top <ArrowUp />
        </a>
      </footer>
    </div>
  )
}
