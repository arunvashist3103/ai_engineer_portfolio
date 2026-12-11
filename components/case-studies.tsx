"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Github } from "lucide-react"
import { cn } from "@/lib/utils"
import { caseStudies, caseStudyFilters, type CaseStudy } from "@/lib/case-studies"
import { ArchitecturePreview } from "./architecture-preview"

type Filter = (typeof caseStudyFilters)[number]

function BreakdownColumn({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <h4 className="font-mono text-[11px] uppercase tracking-widest text-primary">{heading}</h4>
      {children}
    </div>
  )
}

function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card/60 transition-colors hover:border-primary/40">
      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-5 lg:gap-8">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <div className="flex flex-wrap gap-2">
            {study.impact.map((metric) => (
              <span
                key={metric}
                className="rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary"
              >
                {metric}
              </span>
            ))}
          </div>
          <h3 className="text-pretty text-xl font-semibold leading-snug tracking-tight sm:text-2xl">{study.title}</h3>
          <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
            {study.stack.map((tech) => (
              <li key={tech} className="rounded bg-secondary px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                {tech}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <ArchitecturePreview title={study.title} pipeline={study.pipeline} guardrail={study.guardrail} />
        </div>
      </div>

      <div className="grid gap-6 border-t border-border/60 p-5 sm:p-7 md:grid-cols-3">
        <BreakdownColumn heading="The Problem">
          <p className="text-sm leading-relaxed text-muted-foreground">{study.problem}</p>
        </BreakdownColumn>
        <BreakdownColumn heading="Architecture & Guardrails">
          <ul className="flex flex-col gap-2">
            {study.architecture.map((item) => (
              <li key={item} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </BreakdownColumn>
        <BreakdownColumn heading="Measured Outcome">
          <ul className="flex flex-col gap-2">
            {study.outcome.map((item) => (
              <li key={item} className="flex gap-2 text-sm leading-relaxed text-secondary-foreground">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-success" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </BreakdownColumn>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/60 bg-secondary/30 px-5 py-4 sm:px-7">
        <Link
          href={`/blog/${study.breakdownSlug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          View Architecture Breakdown
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <a
          href={study.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          GitHub Repository
        </a>
      </div>
    </article>
  )
}

export function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All")
  const visible = activeFilter === "All" ? caseStudies : caseStudies.filter((s) => s.category === activeFilter)

  return (
    <section id="case-studies" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Production Case Studies</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Systems shipped, evaluated, and running under real load.
            </h2>
          </div>
          <div role="group" aria-label="Filter case studies" className="flex flex-wrap gap-2">
            {caseStudyFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={cn(
                  "rounded-md border px-4 py-2 font-mono text-xs transition-colors",
                  activeFilter === filter
                    ? "border-primary bg-primary/15 text-primary"
                    : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {visible.map((study) => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
        </div>
      </div>
    </section>
  )
}
