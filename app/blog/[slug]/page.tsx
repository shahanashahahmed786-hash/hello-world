"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import type { Post } from "@/lib/storage"
import { getPostBySlug } from "@/lib/storage"
import { AdSlot } from "@/components/ads/ad-slot"
import ReadingProgress from "@/components/ui/reading-progress"
import { Reveal } from "@/components/ui/reveal"

export default function BlogPostPage() {
  const params = useParams<{ slug: string }>()
  const slug = params?.slug
  const [post, setPost] = useState<Post | null>(null)

  useEffect(() => {
    if (typeof slug === "string") {
      const p = getPostBySlug(slug)
      setPost(p && p.published ? p : null)
    }
  }, [slug])

  if (!post) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-2xl font-semibold">Post not found</h1>
        <p className="text-muted-foreground mt-2">It may have been removed or unpublished.</p>
      </main>
    )
  }

  return (
    <>
      <ReadingProgress />
      <main className="mx-auto max-w-3xl px-6 lg:px-8 py-16">
        <Reveal>
          <article>
            {post.coverImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={post.coverImage || "/placeholder.svg"}
                alt={post.title}
                className="w-full h-72 object-cover rounded-lg"
              />
            ) : null}
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance">{post.title}</h1>
            {post.excerpt ? <p className="mt-3 text-lg text-muted-foreground leading-relaxed">{post.excerpt}</p> : null}

            <div className="my-8">
              <AdSlot slotName="In-Article Top" height={120} />
            </div>

            {/* Admin-authored HTML; ensure you only paste trusted content. */}
            <div
              className="max-w-none leading-7 [&_h1]:text-3xl [&_h2]:text-2xl [&_h3]:text-xl [&_*]:mb-4 [&_ul]:list-disc [&_ol]:list-decimal [&_li]:ml-5 [&_img]:rounded-md [&_a]:text-accent [&_a:hover]:underline"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="my-8">
              <AdSlot slotName="In-Article Bottom" height={120} />
            </div>
          </article>
        </Reveal>
      </main>
    </>
  )
}
