"use client"

import type React from "react"

import { useRef } from "react"
import { cn } from "@/lib/utils"

type SpotlightProps = React.PropsWithChildren<{
  className?: string
  radius?: number // px
}>

export function Spotlight({ children, className, radius = 600 }: SpotlightProps) {
  const ref = useRef<HTMLDivElement>(null)

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty("--x", `${x}px`)
    el.style.setProperty("--y", `${y}px`)
    el.style.setProperty("--r", `${radius}px`)
  }

  return (
    <div ref={ref} onMouseMove={onMove} className={cn("spotlight relative rounded-xl", className)}>
      {children}
    </div>
  )
}

export default Spotlight
