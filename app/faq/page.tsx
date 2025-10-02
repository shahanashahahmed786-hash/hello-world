export default function FAQPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Frequently Asked Questions</h1>
      <div className="mt-8 space-y-8">
        <section>
          <h2 className="text-lg font-semibold">How do I create a new blog post?</h2>
          <p className="text-muted-foreground leading-relaxed mt-2">
            Go to the Admin page, log in, then use the editor to write and save your post. It will appear on the Blog
            page if published.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">How do I place ads?</h2>
          <p className="text-muted-foreground leading-relaxed mt-2">
            Replace the AdSlot components with your AdSense or other ad network script snippets. Each slot is clearly
            labeled.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">Where are posts stored?</h2>
          <p className="text-muted-foreground leading-relaxed mt-2">
            Posts are saved to your browser&apos;s localStorage as a front-end only demo. For production, connect a
            backend or database.
          </p>
        </section>
      </div>
    </main>
  )
}
