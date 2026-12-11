import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { type BlogPost, getRelatedPosts } from "@/lib/blog-data"
import { renderMarkdown } from "@/lib/markdown"

interface BlogPostContentProps {
  post: BlogPost
}

export function BlogPostContent({ post }: BlogPostContentProps) {
  const relatedPosts = getRelatedPosts(post.slug)

  return (
    <article className="px-4 pb-20 pt-28 sm:px-6 sm:pt-36">
      <div className="mx-auto flex max-w-2xl flex-col gap-10">
        <header className="flex flex-col gap-6 border-b border-border/60 pb-10">
          <Link
            href="/#notes"
            className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Architecture Notes
          </Link>
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 text-primary">
              {post.category}
            </span>
            <time dateTime={new Date(post.date).toISOString()}>{post.date}</time>
            <span aria-hidden="true">{"•"}</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{post.title}</h1>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
          <p className="text-sm">
            <span className="font-medium">{post.author.name}</span>
            <span className="text-muted-foreground">{` · ${post.author.role}`}</span>
          </p>
        </header>

        <div className="article-body">{renderMarkdown(post.content)}</div>

        <aside className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <p className="font-medium">Dealing with this in production?</p>
            <p className="text-sm text-muted-foreground">Get direct engineering feedback on your architecture.</p>
          </div>
          <Link
            href="/#book"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Book a 15-Min Call
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </aside>

        {relatedPosts.length > 0 && (
          <section aria-labelledby="related-heading" className="flex flex-col gap-4 border-t border-border/60 pt-10">
            <h2 id="related-heading" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              More Architecture Notes
            </h2>
            <ul className="flex flex-col gap-3">
              {relatedPosts.map((related) => (
                <li key={related.slug}>
                  <Link
                    href={`/blog/${related.slug}`}
                    className="group flex items-start justify-between gap-4 rounded-lg border border-border p-4 hover:border-primary/40"
                  >
                    <span className="flex flex-col gap-1">
                      <span className="font-mono text-xs text-primary">{related.category}</span>
                      <span className="text-pretty font-medium">{related.title}</span>
                    </span>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  )
}
