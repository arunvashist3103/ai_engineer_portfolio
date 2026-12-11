const credentials = [
  "6+ Years Engineering Experience",
  "Enterprise Consulting Background (PwC)",
  "Production Python & Cloud",
]

const stackGroups = [
  {
    title: "Orchestration & APIs",
    items: ["LangGraph", "FastAPI", "Pydantic", "OpenAI / Anthropic", "Python"],
  },
  {
    title: "Retrieval & Data",
    items: ["PostgreSQL (pgvector)", "Qdrant", "Hybrid Search", "Semantic Caching"],
  },
  {
    title: "Evals & Infrastructure",
    items: ["Custom Eval Harnesses", "OpenTelemetry", "Docker", "AWS / Azure"],
  },
]

export function CredibilityStrip() {
  return (
    <section aria-label="Experience and core stack" className="border-y border-border/60 bg-card/40 px-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col">
        <ul className="flex flex-col gap-2 border-b border-border/60 py-5 font-mono text-xs text-secondary-foreground sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
          {credentials.map((item, i) => (
            <li key={item} className="flex items-center gap-4">
              {i > 0 && (
                <span className="hidden text-primary sm:inline" aria-hidden="true">
                  {"•"}
                </span>
              )}
              {item}
            </li>
          ))}
        </ul>

        <div className="grid gap-6 py-6 md:grid-cols-3 md:gap-8">
          {stackGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <h2 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{group.title}</h2>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-secondary/50 px-2.5 py-1 font-mono text-xs text-secondary-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
