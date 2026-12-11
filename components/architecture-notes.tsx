import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { blogPosts } from "@/lib/blog-data"

export function ArchitectureNotes() {
  return (
    <section id="notes" className="border-t border-border/60 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Engineering Notes</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Architecture Notes</h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Field-tested breakdowns of the patterns behind reliable AI systems.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col gap-4 rounded-xl border border-border bg-card/60 p-6 transition-colors hover:border-primary/40 hover:bg-card"
            >
              <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                <span className="text-primary">{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="text-pretty text-lg font-semibold leading-snug tracking-tight">{post.title}</h3>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground group-hover:text-primary">
                Read note
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
