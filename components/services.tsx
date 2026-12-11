import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { cn } from "@/lib/utils"

const engagements = [
  {
    title: "AI Architecture & Eval Audit",
    scope: "1 Week • Fixed Scope",
    audience: "For teams with a slow, expensive, or hallucinating prototype.",
    includes: ["Latency & cost bottleneck analysis", "Custom eval harness setup", "Prioritized fix roadmap"],
    featured: false,
  },
  {
    title: "Production RAG / Agent MVP Sprint",
    scope: "2–3 Weeks • Fixed Scope",
    audience: "End-to-end build of a custom multi-agent workflow or retrieval pipeline.",
    includes: ["Multi-agent or RAG pipeline build", "FastAPI endpoints & guardrails", "Observability & eval suite"],
    featured: true,
  },
  {
    title: "Fractional Senior AI & Backend Engineer",
    scope: "Monthly Retainer",
    audience: "Dedicated weekly senior engineering capacity for growing teams.",
    includes: ["Scale AI infrastructure", "Complex tool integrations", "Production reliability ownership"],
    featured: false,
  },
]

export function Services() {
  return (
    <section id="services" className="border-t border-border/60 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Engagement Models</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">How We Can Work Together</h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Clear scope, fixed timelines, and low-risk ways to start. Every engagement ends with working, measured
            software.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {engagements.map((item) => (
            <article
              key={item.title}
              className={cn(
                "relative flex flex-col gap-6 rounded-xl border p-6 sm:p-7",
                item.featured ? "border-primary bg-primary/5" : "border-border bg-card/60",
              )}
            >
              {item.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 font-mono text-[11px] font-medium text-primary-foreground">
                  Most Popular
                </span>
              )}
              <div className="flex flex-col gap-3">
                <span className="w-fit rounded-md border border-border bg-secondary/60 px-2.5 py-1 font-mono text-xs text-secondary-foreground">
                  {item.scope}
                </span>
                <h3 className="text-pretty text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.audience}</p>
              </div>
              <ul className="flex flex-1 flex-col gap-2.5">
                {item.includes.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm text-secondary-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {line}
                  </li>
                ))}
              </ul>
              <Link
                href="#book"
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors",
                  item.featured
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-border hover:bg-secondary",
                )}
              >
                Select Sprint
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">{`: ${item.title}`}</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
