export type CaseStudyCategory = "Agents" | "RAG" | "Backend"

export interface ArchitectureNode {
  label: string
  detail: string
}

export interface CaseStudy {
  id: string
  category: CaseStudyCategory
  title: string
  impact: string[]
  stack: string[]
  problem: string
  architecture: string[]
  outcome: string[]
  pipeline: ArchitectureNode[]
  guardrail: string
  breakdownSlug: string
  repoUrl: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: "multi-agent-research",
    category: "Agents",
    title: "Autonomous Multi-Agent Research & Synthesis Orchestrator",
    impact: ["94% Groundedness", "Sub-3s p95 Latency"],
    stack: ["LangGraph", "PostgreSQL", "FastAPI", "Anthropic"],
    problem:
      "An analyst team relied on a single-prompt research bot that fabricated citations on multi-hop questions and lost all progress whenever a long-running job failed mid-way.",
    architecture: [
      "LangGraph supervisor routing planner, retriever, and synthesizer agents with typed Pydantic state.",
      "PostgreSQL checkpointer for resumable runs and full step-level replay.",
      "Human-in-the-Loop approval gates before any synthesized claim is published.",
    ],
    outcome: [
      "94% groundedness on a 12-case multi-hop eval dataset (up from 61%).",
      "Sub-3s p95 latency per agent step under production load.",
      "Zero lost runs after checkpointing shipped.",
    ],
    pipeline: [
      { label: "Planner", detail: "decompose" },
      { label: "Retriever", detail: "2-hop" },
      { label: "Synthesizer", detail: "cite" },
      { label: "HITL Gate", detail: "approve" },
    ],
    guardrail: "Postgres checkpointer",
    breakdownSlug: "groundedness-vs-faithfulness-multi-hop-langgraph",
    repoUrl: "https://github.com/your-handle/langgraph-research-orchestrator",
  },
  {
    id: "multi-tenant-rag",
    category: "RAG",
    title: "Multi-Tenant Enterprise RAG Engine with Hybrid Search",
    impact: ["45% Token Cost Reduction", "Strict Tenant Isolation"],
    stack: ["pgvector", "BM25", "Semantic Cache", "FastAPI"],
    problem:
      "A B2B SaaS needed document Q&A across hundreds of customers. Pure vector search missed exact product codes, and a shared index created real cross-tenant leakage risk.",
    architecture: [
      "Hybrid retrieval: pgvector dense search fused with BM25 via reciprocal rank fusion, then cross-encoder re-ranking.",
      "Tenant isolation enforced at the database layer with row-level security on every chunk.",
      "Semantic cache keyed on tenant + normalized query embedding with similarity thresholds.",
    ],
    outcome: [
      "45% reduction in LLM token spend via semantic caching.",
      "+31% recall@5 on exact-match queries versus vector-only search.",
      "Zero cross-tenant retrievals across the isolation test suite.",
    ],
    pipeline: [
      { label: "Query", detail: "tenant ctx" },
      { label: "Cache", detail: "semantic" },
      { label: "Hybrid", detail: "vec + BM25" },
      { label: "Re-rank", detail: "cross-enc" },
    ],
    guardrail: "Row-level tenant isolation",
    breakdownSlug: "why-naive-rag-fails-in-production",
    repoUrl: "https://github.com/your-handle/multi-tenant-hybrid-rag",
  },
  {
    id: "async-tool-gateway",
    category: "Backend",
    title: "High-Throughput Async AI Tool-Calling Gateway",
    impact: ["1.2k req/s Sustained", "99.95% Uptime"],
    stack: ["FastAPI", "asyncpg", "Pydantic", "OpenTelemetry"],
    problem:
      "A product team's tool-calling layer opened a new database connection per request, crashed on malformed model output, and failed hard whenever a provider rate-limited them.",
    architecture: [
      "FastAPI lifespan-managed connection pools shared safely across async workers.",
      "Structured output validation with Pydantic and automatic repair-retry on schema failure.",
      "Provider fallbacks with token-bucket rate limiting, plus OpenTelemetry tracing on every tool call.",
    ],
    outcome: [
      "Sustained 1.2k req/s with p99 under 800ms gateway overhead.",
      "Malformed tool-call failures reduced from 4.1% to 0.2%.",
      "Mean time to diagnose incidents dropped from hours to minutes.",
    ],
    pipeline: [
      { label: "Ingress", detail: "rate limit" },
      { label: "Router", detail: "fallback" },
      { label: "Validate", detail: "pydantic" },
      { label: "Trace", detail: "otel" },
    ],
    guardrail: "Lifespan connection pool",
    breakdownSlug: "fastapi-lifespans-postgres-pools-stateful-ai",
    repoUrl: "https://github.com/your-handle/async-ai-tool-gateway",
  },
]

export const caseStudyFilters = ["All", "Agents", "RAG", "Backend"] as const
