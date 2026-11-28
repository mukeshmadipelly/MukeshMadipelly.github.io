"use client"

import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import {
  animate,
  AnimatePresence,
  motion,
  MotionValue,
  useAnimation,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react"
import { cn } from "@/lib/utils"

interface DockContextType {
  width: number
  hovered: boolean
  setIsZooming: (value: boolean) => void
  zoomLevel: MotionValue<number>
  mouseX: MotionValue<number>
  animatingIndexes: number[]
  setAnimatingIndexes: (indexes: number[]) => void
}

const INITIAL_WIDTH = 44

const DockContext = createContext<DockContextType>({
  width: 0,
  hovered: false,
  setIsZooming: () => {},
  zoomLevel: null as unknown as MotionValue<number>,
  mouseX: null as unknown as MotionValue<number>,
  animatingIndexes: [],
  setAnimatingIndexes: () => {},
})

const useDock = () => useContext(DockContext)

interface DockProps {
  className?: string
  children: ReactNode
}

function useCallbackRef<T extends (...args: never[]) => unknown>(callback: T): T {
  const callbackRef = useRef(callback)
  useEffect(() => {
    callbackRef.current = callback
  })
  return useMemo(() => ((...args: never[]) => callbackRef.current?.(...args)) as T, [])
}

function useWindowResize(callback: (width: number, height: number) => void) {
  const callbackRef = useCallbackRef(callback)
  useEffect(() => {
    const handleResize = () => callbackRef(window.innerWidth, window.innerHeight)
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [callbackRef])
}

export function Dock({ className, children }: DockProps) {
  const [hovered, setHovered] = useState(false)
  const [width, setWidth] = useState(0)
  const dockRef = useRef<HTMLDivElement>(null)
  const isZooming = useRef(false)
  const [animatingIndexes, setAnimatingIndexes] = useState<number[]>([])

  const setIsZooming = useCallback((value: boolean) => {
    isZooming.current = value
    setHovered(!value)
  }, [])

  const zoomLevel = useMotionValue(1)

  useWindowResize(() => {
    setWidth(dockRef.current?.clientWidth || 0)
  })

  const mouseX = useMotionValue(Infinity)

  return (
    <DockContext.Provider
      value={{
        hovered,
        setIsZooming,
        width,
        zoomLevel,
        mouseX,
        animatingIndexes,
        setAnimatingIndexes,
      }}
    >
      <motion.div
        ref={dockRef}
        className={cn(
          "fixed bottom-4 left-1/2 z-40 flex h-14 items-end gap-2.5 rounded-2xl px-3 py-2 backdrop-blur-xl",
          "bg-white/70 border border-white/60 shadow-[0_12px_40px_rgba(15,23,42,0.12)]",
          "dark:bg-slate-900/75 dark:border-white/15 dark:shadow-[0_12px_40px_rgba(0,0,0,0.5)]",
          className
        )}
        onMouseMove={(e) => {
          mouseX.set(e.clientX)
          if (!isZooming.current) {
            setHovered(true)
          }
        }}
        onMouseLeave={() => {
          mouseX.set(Infinity)
          setHovered(false)
        }}
        style={{
          x: "-50%",
          scale: zoomLevel,
        }}
      >
        {children}
      </motion.div>
    </DockContext.Provider>
  )
}

interface DockCardProps {
  children: ReactNode
  id: string
  label: string
  href?: string
  external?: boolean
  onClick?: () => void
  active?: boolean
}

export function DockCard({
  children,
  id,
  label,
  href,
  external,
  onClick,
  active,
}: DockCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null)
  const [isTipVisible, setIsTipVisible] = useState(false)
  const dock = useDock()
  const controls = useAnimation()

  const distance = useTransform(dock.mouseX, (val) => {
    const bounds = cardRef.current?.getBoundingClientRect() ?? { x: 0, width: 0 }
    return val - bounds.x - bounds.width / 2
  })

  const widthSync = useTransform(distance, [-140, 0, 140], [INITIAL_WIDTH, 68, INITIAL_WIDTH])
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 180, damping: 14 })

  const handleAction = () => {
    controls.start({
      y: [0, -14, 0],
      transition: { duration: 0.4, ease: "easeOut" },
    })

    if (onClick) {
      onClick()
    } else if (href) {
      if (external) {
        window.open(href, "_blank", "noopener,noreferrer")
      } else {
        window.location.href = href
      }
    }
  }

  return (
    <div
      className="relative flex flex-col items-center gap-1"
      key={id}
      onMouseEnter={() => setIsTipVisible(true)}
      onMouseLeave={() => setIsTipVisible(false)}
    >
      <AnimatePresence>
        {isTipVisible && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ duration: 0.14 }}
            className={cn(
              "pointer-events-none absolute -top-9 whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium shadow-md",
              "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
            )}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.button
        ref={cardRef}
        type="button"
        aria-label={label}
        onClick={handleAction}
        style={{ width }}
        animate={controls}
        whileTap={{ scale: 0.92 }}
        className={cn(
          "relative flex aspect-square cursor-pointer items-center justify-center rounded-xl border transition-colors",
          "border-black/5 bg-white/85 text-slate-800 hover:bg-white shadow-sm",
          "dark:border-white/10 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:bg-slate-700"
        )}
      >
        {children}
      </motion.button>

      {active && (
        <span className="h-1 w-1 rounded-full bg-slate-900 dark:bg-white" />
      )}
    </div>
  )
}

export function DockDivider() {
  return (
    <div className="flex h-8 items-center px-1" aria-hidden="true">
      <span className="h-full w-px rounded bg-slate-900/15 dark:bg-white/15" />
    </div>
  )
}
