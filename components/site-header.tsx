"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

export default function SiteHeader() {
  const [isAuthed, setIsAuthed] = useState(false)

  useEffect(() => {
    try {
      const v = localStorage.getItem("admin_session")
      setIsAuthed(v === "true")
    } catch {}
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="font-semibold text-xl tracking-tight hover:opacity-80 transition-opacity">
            BlogPress
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <Link href="/blog" className="hover:text-accent transition-colors">
              Blog
            </Link>
            <Link href="/faq" className="hover:text-accent transition-colors">
              FAQ
            </Link>
            <Link href="/privacy-policy" className="hover:text-accent transition-colors">
              Privacy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-accent transition-colors">
              Terms
            </Link>
            <Link
              href={isAuthed ? "/admin/dashboard" : "/admin"}
              className="rounded-md bg-primary text-primary-foreground px-4 py-2 hover:opacity-90 transition-opacity"
            >
              {isAuthed ? "Dashboard" : "Admin"}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
