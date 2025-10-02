"use client"

import type React from "react"

import { useRef, useCallback } from "react"
import { cn } from "@/lib/utils"

type TiltCardProps = React.PropsWithChildren<{
  className?: string
  maxTilt?: number // in degrees
  glare?: boolean
}>

export function TiltCard({ className, children, maxTilt = 8, glare = false }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      const rx = (py - 0.5) * -2 * maxTilt
      const ry = (px - 0.5) * 2 * maxTilt

      el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`
      if (glare) {
        el.style.setProperty("--glx", `${px * 100}%`)
        el.style.setProperty("--gly", `${py * 100}%`)
      }
    },
    [maxTilt, glare],
  )

  const reset = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0)"
  }, [])

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={cn(
        "transition-transform duration-200 will-change-transform",
        glare &&
          "relative after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-[radial-gradient(400px_circle_at_var(--glx,_50%)_var(--gly,_50%),_oklch(0.98_0_0_/_0.15),_transparent_60%)]",
        className,
      )}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  )
}

export default TiltCard
