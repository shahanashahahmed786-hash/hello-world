"use client"

import { useEffect, useState } from "react"

export function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function onScroll() {
      const h = document.documentElement
      const scrollTop = h.scrollTop || document.body.scrollTop
      const scrollHeight = h.scrollHeight || document.body.scrollHeight
      const clientHeight = h.clientHeight
      const total = scrollHeight - clientHeight
      const pct = total > 0 ? (scrollTop / total) * 100 : 0
      setProgress(Math.min(100, Math.max(0, pct)))
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className="fixed inset-x-0 top-0 z-40 h-1 bg-border/40">
      <div
        className="h-full bg-accent transition-[width] duration-200"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />
    </div>
  )
}

export default ReadingProgress
