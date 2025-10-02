"use client"

export type Post = {
  id: string
  title: string
  slug: string
  content: string // HTML
  excerpt?: string
  coverImage?: string
  tags?: string[]
  published: boolean
  createdAt: number
  updatedAt: number
}

const POSTS_KEY = "blog_posts"
const SESSION_KEY = "admin_session"

function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function safeSet<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}

export function getPosts(): Post[] {
  return safeGet<Post[]>(POSTS_KEY, [])
}

export function savePost(next: Post) {
  const list = getPosts()
  const idx = list.findIndex((p) => p.id === next.id)
  if (idx >= 0) list[idx] = next
  else list.push(next)
  list.sort((a, b) => b.updatedAt - a.updatedAt)
  safeSet(POSTS_KEY, list)
}

export function deletePost(id: string) {
  const list = getPosts().filter((p) => p.id !== id)
  safeSet(POSTS_KEY, list)
}

export function getPostBySlug(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug)
}

export function isLoggedIn(): boolean {
  try {
    return localStorage.getItem(SESSION_KEY) === "true"
  } catch {
    return false
  }
}

export function setLoggedIn(v: boolean) {
  try {
    localStorage.setItem(SESSION_KEY, v ? "true" : "false")
  } catch {}
}
