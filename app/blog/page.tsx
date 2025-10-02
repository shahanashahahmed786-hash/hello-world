"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import type { Post } from "@/lib/storage"
import { getPosts } from "@/lib/storage"
import { AdSlot } from "@/components/ads/ad-slot"
import TiltCard from "@/components/ui/tilt-card"
import { Reveal } from "@/components/ui/reveal"

export default function BlogIndex() {
  const [posts, setPosts] = useState<Post[]>([])

  useEffect(() => {
    setPosts(getPosts().filter((p) => p.published))
  }, [])

  return (
    <main className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold tracking-tight">All Posts</h1>
        <span className="text-sm text-muted-foreground">{posts.length} posts</span>
      </div>

      <div className="grid gap-10 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <Reveal>
            <div className="grid gap-8 sm:grid-cols-2">
              {posts.map((p) => (
                <TiltCard
                  key={p.id}
                  className="group rounded-lg border bg-card overflow-hidden hover:shadow-lg transition-shadow"
                  glare
                >
                  {/* Cover */}
                  {p.coverImage ? (
                    <div className="aspect-video overflow-hidden bg-muted shine-on-hover">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.coverImage || "/placeholder.svg"}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div className="aspect-video bg-muted flex items-center justify-center">
                      <span className="text-muted-foreground text-sm">No image</span>
                    </div>
                  )}
                  {/* Content */}
                  <div className="p-6 space-y-3">
                    <h2 className="text-xl font-semibold leading-tight">
                      <Link href={`/blog/${p.slug}`} className="hover:text-accent transition-colors">
                        {p.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{p.excerpt}</p>
                    <Link
                      href={`/blog/${p.slug}`}
                      className="inline-flex text-sm font-medium text-accent hover:underline btn-animate"
                    >
                      Read more →
                    </Link>
                  </div>
                </TiltCard>
              ))}
              {posts.length === 0 && (
                <div className="col-span-full rounded-lg border bg-card p-8 text-center text-muted-foreground">
                  No posts yet.
                </div>
              )}
            </div>
          </Reveal>
        </section>

        <aside className="space-y-6">
          <AdSlot slotName="Blog Sidebar Top" height={250} />
          <AdSlot slotName="Blog Sidebar Middle" height={180} />
          <AdSlot slotName="Blog Sidebar Bottom" height={250} />
        </aside>
      </div>
    </main>
  )
}
