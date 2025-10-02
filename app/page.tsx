"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import type { Post } from "@/lib/storage"
import { getPosts } from "@/lib/storage"
import { AdSlot } from "@/components/ads/ad-slot"
import { Reveal } from "@/components/ui/reveal"
import { Spotlight } from "@/components/ui/spotlight"

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([])

  useEffect(() => {
    setPosts(getPosts().filter((p) => p.published))
  }, [])

  return (
    <main className="mx-auto max-w-7xl px-6 lg:px-8">
      <section className="py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* LEFT */}
          <Spotlight className="p-1">
            <div className="space-y-6 relative z-10">
              <Reveal>
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-balance leading-tight">
                  Share your stories with the world
                </h1>
              </Reveal>
              <Reveal delay={80}>
                <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                  A modern blogging platform with a powerful admin panel and monetization tools. Write, publish, and
                  earn from your content with ease.
                </p>
              </Reveal>
              <Reveal delay={140}>
                <div className="flex items-center gap-4 pt-2">
                  <a
                    href="/blog"
                    className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-medium hover:opacity-90 btn-animate"
                  >
                    Read the Blog
                  </a>
                  <a
                    href="/admin"
                    className="inline-flex items-center justify-center rounded-lg border border-border px-6 py-3 font-medium hover:bg-secondary btn-animate"
                  >
                    Admin Login
                  </a>
                </div>
              </Reveal>
            </div>
          </Spotlight>

          {/* RIGHT (AdSlot or visual) */}
          <AdSlot slotName="Homepage Hero" height={320} />
        </div>
      </section>

      <section className="py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold tracking-tight">Latest Posts</h2>
          <Link href="/blog" className="text-sm font-medium text-accent hover:underline">
            View all posts →
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 6).map((p) => (
            <article
              key={p.id}
              className="group rounded-lg border bg-card overflow-hidden hover:shadow-lg transition-shadow"
            >
              {p.coverImage ? (
                <div className="aspect-video overflow-hidden bg-muted">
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
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-semibold leading-tight">
                  <Link href={`/blog/${p.slug}`} className="hover:text-accent transition-colors">
                    {p.title}
                  </Link>
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{p.excerpt}</p>
                <Link href={`/blog/${p.slug}`} className="inline-flex text-sm font-medium text-accent hover:underline">
                  Read more →
                </Link>
              </div>
            </article>
          ))}
          {posts.length === 0 && (
            <div className="col-span-full text-center py-16 text-muted-foreground">
              No posts yet.{" "}
              <Link href="/admin" className="underline">
                Create your first post
              </Link>
              .
            </div>
          )}
        </div>
      </section>

      <section className="py-16">
        <AdSlot slotName="Homepage Bottom" height={250} />
      </section>
    </main>
  )
}
