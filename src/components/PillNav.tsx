import { motion } from "motion/react"
import { cn } from "@/lib/utils"

export interface NavItem {
  id: string
  label: string
}

interface PillNavProps {
  items: NavItem[]
  activeId: string
  onSelect: (id: string) => void
}

export function PillNav({ items, activeId, onSelect }: PillNavProps) {
  return (
    <header className="fixed top-4 left-1/2 z-40 -translate-x-1/2">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "flex items-center gap-1 rounded-full p-1.5 backdrop-blur-xl transition-colors duration-300",
          "bg-white/65 border border-white/60 shadow-[0_8px_32px_rgba(15,23,42,0.08)]",
          "dark:bg-slate-900/70 dark:border-white/15 dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
        )}
      >
        {items.map((item) => {
          const isActive = item.id === activeId
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={cn(
                "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 cursor-pointer",
                isActive
                  ? "text-white dark:text-slate-950"
                  : "text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="top-pill-indicator"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                  className={cn(
                    "absolute inset-0 rounded-full",
                    "bg-slate-950 shadow-sm dark:bg-white"
                  )}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          )
        })}
      </nav>
    </header>
  )
}
