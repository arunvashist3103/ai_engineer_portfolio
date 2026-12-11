"use client"

import { useState } from "react"
import { ChevronRight, Play, X } from "lucide-react"
import type { ArchitectureNode } from "@/lib/case-studies"

interface ArchitecturePreviewProps {
  title: string
  pipeline: ArchitectureNode[]
  guardrail: string
}

export function ArchitecturePreview({ title, pipeline, guardrail }: ArchitecturePreviewProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="diagram-grid relative overflow-hidden rounded-lg border border-border bg-background">
      <div className="flex items-center justify-between border-b border-border/60 px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
        <span>system.architecture</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
          live trace
        </span>
      </div>

      <div className="flex flex-col items-center gap-5 px-4 py-8 sm:px-6">
        <ol className="flex flex-wrap items-center justify-center gap-y-3" aria-label={`${title} pipeline`}>
          {pipeline.map((node, i) => (
            <li key={node.label} className="flex items-center">
              <span className="flex min-w-20 flex-col items-center gap-0.5 rounded-md border border-primary/40 bg-card px-3 py-2 text-center">
                <span className="text-xs font-medium text-foreground">{node.label}</span>
                <span className="font-mono text-[10px] text-muted-foreground">{node.detail}</span>
              </span>
              {i < pipeline.length - 1 && (
                <ChevronRight className="mx-1 h-4 w-4 shrink-0 text-primary/70" aria-hidden="true" />
              )}
            </li>
          ))}
        </ol>
        <span className="rounded border border-dashed border-border px-3 py-1 font-mono text-[10px] text-muted-foreground">
          {guardrail}
        </span>
      </div>

      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group absolute inset-0 flex items-center justify-center bg-background/40 opacity-100 transition-colors hover:bg-background/60 focus-visible:bg-background/60"
        >
          <span className="flex items-center gap-2.5 rounded-full border border-border bg-card/95 py-1.5 pl-1.5 pr-4 text-sm font-medium shadow-lg transition-transform group-hover:scale-105">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            </span>
            Watch 90s Walkthrough
          </span>
        </button>
      ) : (
        <div
          role="status"
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background/95 px-6 text-center"
        >
          <p className="font-mono text-xs text-muted-foreground">walkthrough.mp4</p>
          <p className="max-w-xs text-sm text-secondary-foreground">
            Video embed slot. Drop in a Loom or YouTube walkthrough for this system.
          </p>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs hover:bg-secondary"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Back to diagram
          </button>
        </div>
      )}
    </div>
  )
}
