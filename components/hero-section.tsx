import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { siteConfig } from "@/lib/site-config"

export function HeroSection() {
  return (
    <section className="px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-40">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/60 px-3.5 py-1.5 font-mono text-xs text-secondary-foreground opacity-0 animate-fade-in-up">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          {siteConfig.availability}
        </p>

        <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-tight tracking-tight opacity-0 animate-fade-in-up stagger-1 sm:text-5xl lg:text-6xl">
          I build production-grade RAG pipelines and multi-agent automations that{" "}
          <span className="text-primary">{"don't hallucinate or break at scale."}</span>
        </h1>

        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground opacity-0 animate-fade-in-up stagger-2">
          Senior Backend & AI Engineer with 6+ years of enterprise consulting and production delivery experience. I help
          funded startups turn fragile AI prototypes into evaluated, low-latency systems.
        </p>

        <div className="flex w-full flex-col gap-3 opacity-0 animate-fade-in-up stagger-3 sm:w-auto sm:flex-row">
          <Link
            href="#book"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Book a Discovery Call
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="#case-studies"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card/60 px-6 py-3 text-sm font-medium transition-colors hover:border-foreground/30 hover:bg-secondary"
          >
            Explore Production Case Studies
          </Link>
        </div>
      </div>
    </section>
  )
}
