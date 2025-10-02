// Simple Admin Login Page
"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { isLoggedIn, setLoggedIn } from "@/lib/storage"

const ADMIN_ID = "ShahanaAhmed"
const ADMIN_PASSWORD = "Shahana000"

export default function AdminLoginPage() {
  const router = useRouter()

  useEffect(() => {
    if (isLoggedIn()) router.replace("/admin/dashboard")
  }, [router])

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const id = String(data.get("id") || "")
    const pw = String(data.get("password") || "")
    if (id === ADMIN_ID && pw === ADMIN_PASSWORD) {
      setLoggedIn(true)
      router.replace("/admin/dashboard")
    } else {
      alert("Invalid credentials")
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-semibold">Admin Login</h1>
      <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
        <label className="grid gap-1">
          <span className="text-sm text-muted-foreground">Admin ID</span>
          <input className="rounded-md border bg-background px-3 py-2" name="id" placeholder="Admin ID" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-muted-foreground">Password</span>
          <input
            className="rounded-md border bg-background px-3 py-2"
            type="password"
            name="password"
            placeholder="Password"
          />
        </label>
        <button className="rounded-md border bg-primary text-primary-foreground px-4 py-2" type="submit">
          Login
        </button>
      </form>
      <p className="mt-4 text-xs text-muted-foreground">
        For demo only. Front-end authentication with localStorage is not secure for production use.
      </p>
    </main>
  )
}
