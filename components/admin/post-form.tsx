"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { RichTextEditor, type RichTextEditorRef } from "@/components/editor/rich-text-editor"
import { type Post, deletePost, getPosts, savePost } from "@/lib/storage"
import { ensureUniqueSlug, slugify } from "@/lib/slugify"
import { AdSlot } from "@/components/ads/ad-slot"

type Draft = {
  id: string
  title: string
  slug: string
  excerpt: string
  coverImage: string
  tags: string
  published: boolean
  content: string
}

function newDraft(): Draft {
  return {
    id: "",
    title: "",
    slug: "",
    excerpt: "",
    coverImage: "",
    tags: "",
    published: true,
    content: "",
  }
}

export default function PostForm() {
  const [draft, setDraft] = useState<Draft>(newDraft())
  const [posts, setPosts] = useState<Post[]>([])
  const editorRef = useRef<RichTextEditorRef>(null)

  useEffect(() => {
    setPosts(getPosts())
  }, [])

  const existingSlugs = useMemo(() => posts.map((p) => p.slug), [posts])

  function handleTitleChange(v: string) {
    const base = slugify(v)
    const unique = draft.id
      ? base // keep slug stable while editing unless user edits slug manually
      : ensureUniqueSlug(base, existingSlugs)
    setDraft((d) => ({ ...d, title: v, slug: unique }))
  }

  function handleSave() {
    const now = Date.now()
    const html = editorRef.current?.getHTML() || draft.content || ""
    if (!draft.title.trim() || !draft.slug.trim()) {
      alert("Title and slug are required")
      return
    }

    const id = draft.id || `post_${now}`
    const post: Post = {
      id,
      title: draft.title.trim(),
      slug: draft.slug.trim(),
      excerpt: draft.excerpt.trim(),
      coverImage: draft.coverImage.trim(),
      tags: draft.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      content: html,
      published: draft.published,
      createdAt: draft.id ? posts.find((p) => p.id === draft.id)?.createdAt || now : now,
      updatedAt: now,
    }

    savePost(post)
    setPosts(getPosts())
    setDraft({ ...newDraft(), id: "" })
    editorRef.current?.clear()
    alert("Post saved!")
  }

  function handleEdit(p: Post) {
    setDraft({
      id: p.id,
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt || "",
      coverImage: p.coverImage || "",
      tags: (p.tags || []).join(", "),
      published: p.published,
      content: p.content,
    })
    setTimeout(() => {
      editorRef.current?.setHTML(p.content)
    }, 0)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function handleDelete(id: string) {
    if (!confirm("Delete this post?")) return
    deletePost(id)
    setPosts(getPosts())
    if (draft.id === id) {
      setDraft({ ...newDraft(), id: "" })
      editorRef.current?.clear()
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <h2 className="text-xl font-semibold mb-3">Create / Edit Post</h2>
        <div className="grid grid-cols-1 gap-4">
          <label className="grid gap-1">
            <span className="text-sm text-muted-foreground">Title</span>
            <input
              className="rounded-md border bg-background px-3 py-2"
              value={draft.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Post title"
            />
          </label>
          <label className="grid gap-1">
            <span className="text-sm text-muted-foreground">Slug</span>
            <input
              className="rounded-md border bg-background px-3 py-2"
              value={draft.slug}
              onChange={(e) => setDraft((d) => ({ ...d, slug: slugify(e.target.value) }))}
              placeholder="post-title-slug"
            />
          </label>
          <label className="grid gap-1">
            <span className="text-sm text-muted-foreground">Excerpt</span>
            <textarea
              className="rounded-md border bg-background px-3 py-2"
              value={draft.excerpt}
              onChange={(e) => setDraft((d) => ({ ...d, excerpt: e.target.value }))}
              placeholder="Short post summary"
              rows={3}
            />
          </label>
          <label className="grid gap-1">
            <span className="text-sm text-muted-foreground">Cover Image URL</span>
            <input
              className="rounded-md border bg-background px-3 py-2"
              value={draft.coverImage}
              onChange={(e) => setDraft((d) => ({ ...d, coverImage: e.target.value }))}
              placeholder="https://..."
            />
          </label>
          <label className="grid gap-1">
            <span className="text-sm text-muted-foreground">Tags (comma separated)</span>
            <input
              className="rounded-md border bg-background px-3 py-2"
              value={draft.tags}
              onChange={(e) => setDraft((d) => ({ ...d, tags: e.target.value }))}
              placeholder="tech, news, tutorial"
            />
          </label>
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={draft.published}
              onChange={(e) => setDraft((d) => ({ ...d, published: e.target.checked }))}
            />
            <span>Published</span>
          </label>

          <div className="mt-2">
            <RichTextEditor
              ref={editorRef}
              initialHTML={draft.content}
              onChange={(html) => setDraft((d) => ({ ...d, content: html }))}
            />
          </div>

          <div className="flex items-center gap-3">
            <button className="rounded-md border bg-primary text-primary-foreground px-4 py-2" onClick={handleSave}>
              Save Post
            </button>
            <button
              className="rounded-md border px-4 py-2"
              onClick={() => {
                setDraft({ ...newDraft(), id: "" })
                editorRef.current?.clear()
              }}
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      <aside className="lg:col-span-1 space-y-4">
        <AdSlot slotName="Admin Sidebar Top" height={180} />
        <div className="rounded-md border p-3">
          <h3 className="font-medium mb-2">Your Posts</h3>
          <ul className="space-y-2">
            {posts.length === 0 && <li className="text-sm text-muted-foreground">No posts yet.</li>}
            {posts.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="truncate">{p.title}</div>
                  <div className="text-xs text-muted-foreground truncate">/{p.slug}</div>
                </div>
                <div className="shrink-0 flex items-center gap-2">
                  <button className="text-xs underline" onClick={() => handleEdit(p)}>
                    Edit
                  </button>
                  <button className="text-xs text-destructive underline" onClick={() => handleDelete(p.id)}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <AdSlot slotName="Admin Sidebar Bottom" height={250} />
      </aside>
    </div>
  )
}
