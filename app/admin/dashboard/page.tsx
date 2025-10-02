"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { isLoggedIn, setLoggedIn } from "@/lib/storage"
import PostForm from "@/components/admin/post-form"

export default function AdminDashboardPage() {
  const router = useRouter()

  useEffect(() => {
    if (!isLoggedIn()) router.replace("/admin")
  }, [router])

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <button
          className="rounded-md border px-3 py-2"
          onClick={() => {
            setLoggedIn(false)
            router.replace("/admin")
          }}
        >
          Logout
        </button>
      </div>
      <PostForm />
    </main>
  )
}
