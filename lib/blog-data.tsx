import { siteConfig } from "./site-config"

export interface BlogPost {
  id: number
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  readTime: string
  category: string
  tags: string[]
  author: {
    name: string
    role: string
  }
  featured: boolean
}

const author = { name: siteConfig.name, role: siteConfig.role }

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "groundedness-vs-faithfulness-multi-hop-langgraph",
    title: "Measuring Groundedness vs. Faithfulness Across Multi-Hop LangGraph Agents",
    excerpt:
      "Two metrics that sound identical but fail in different ways. How to build an eval harness that catches multi-hop citation drift before your users do.",
    date: "November 18, 2026",
    readTime: "11 min read",
    category: "Evals",
    tags: ["LangGraph", "Evals", "Agents"],
    author,
    featured: true,
    content: `
## The problem with a single "accuracy" score

Most teams evaluate agents with one number. That number hides the two distinct ways a multi-hop agent fails: it can invent facts that are not in the retrieved context, or it can cite the right context and still draw the wrong conclusion.

**Groundedness** asks: is every claim supported by a retrieved source? **Faithfulness** asks: does the final answer correctly reflect what those sources say, across every hop?

## Why multi-hop makes this harder

In a two-hop question, the agent retrieves evidence A, uses it to form a sub-query, then retrieves evidence B. Errors compound. A claim can be grounded in B while B was only retrieved because of a misread of A.

- Score each hop independently, not just the final answer
- Persist intermediate state so failed runs can be replayed exactly
- Track which hop introduced the first unsupported claim

## Building the eval harness

Start small and adversarial. A 12-case dataset that covers your real failure modes is worth more than 500 synthetic questions.

\`\`\`python
class HopResult(BaseModel):
    hop: int
    claims: list[str]
    supported: list[bool]
    sources: list[str]

def groundedness(results: list[HopResult]) -> float:
    total = sum(len(r.claims) for r in results)
    ok = sum(sum(r.supported) for r in results)
    return ok / total if total else 0.0
\`\`\`

## Using the LangGraph checkpointer for replay

Because every node writes state to a PostgreSQL checkpointer, any failing eval case can be resumed from the exact hop that went wrong. This turns debugging from guesswork into a deterministic replay.

## What to measure in CI

1. Groundedness per hop, with a hard floor
2. Faithfulness of the final synthesis
3. p95 latency per node, not just end-to-end

> If you only measure the final answer, you will ship regressions in hop two that look like wins in hop three.
`,
  },
  {
    id: 2,
    slug: "fastapi-lifespans-postgres-pools-stateful-ai",
    title: "Designing FastAPI Lifespans and PostgreSQL Connection Pools for Stateful AI Workflows",
    excerpt:
      "Per-request connections quietly kill AI backends under load. A practical pattern for lifespan-managed pools, checkpointers, and graceful shutdown.",
    date: "October 29, 2026",
    readTime: "9 min read",
    category: "Backend",
    tags: ["FastAPI", "PostgreSQL", "Python"],
    author,
    featured: false,
    content: `
## The failure mode

AI workflows hold state longer than typical CRUD requests. An agent run might stream for 20 seconds while writing checkpoints. If every request opens its own database connection, you exhaust Postgres long before you exhaust CPU.

## Use the lifespan, not startup events

FastAPI's lifespan context manager gives you one place to create shared resources and one place to tear them down cleanly.

\`\`\`python
@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.pool = await asyncpg.create_pool(
        dsn=settings.database_url,
        min_size=5,
        max_size=20,
        command_timeout=30,
    )
    yield
    await app.state.pool.close()

app = FastAPI(lifespan=lifespan)
\`\`\`

## Sizing the pool

- Start with max_size close to your Postgres connection budget divided by replica count
- Keep long-running agent checkpoints on a separate, smaller pool
- Always set a command timeout so a stuck query cannot pin a connection forever

## Sharing the pool with a LangGraph checkpointer

The checkpointer should borrow from the same lifespan-managed pool rather than create its own. This keeps your total connection count predictable and observable.

## Graceful shutdown

On deploy, in-flight agent runs need time to write their final checkpoint. Drain traffic first, then close the pool. Because state is checkpointed, any interrupted run can resume on the next instance.

> Connection pooling is not an optimization for AI backends. It is the difference between a demo and a system.
`,
  },
  {
    id: 3,
    slug: "why-naive-rag-fails-in-production",
    title: "Why Naive RAG Fails in Production (And How Hybrid Search + Re-Ranking Fixes It)",
    excerpt:
      "Vector-only retrieval looks great in demos and quietly fails on product codes, acronyms, and exact names. Here is the hybrid pipeline that holds up.",
    date: "October 7, 2026",
    readTime: "10 min read",
    category: "RAG",
    tags: ["RAG", "pgvector", "Hybrid Search"],
    author,
    featured: false,
    content: `
## The demo-to-production gap

Naive RAG embeds chunks, embeds the query, and returns the nearest neighbors. It works beautifully on conversational questions and fails on the queries real users type: SKU numbers, error codes, legal clause references, and people's names.

## Three reasons it breaks

- Embeddings blur exact tokens, so "ERR-4021" and "ERR-4012" look nearly identical
- Top-k by cosine similarity returns redundant chunks from the same section
- There is no step that checks whether a chunk actually answers the question

## The hybrid pipeline

Run dense and sparse retrieval in parallel, then fuse the results.

\`\`\`sql
SELECT id, content,
       1 - (embedding <=> $1) AS dense_score,
       ts_rank(tsv, plainto_tsquery($2)) AS sparse_score
FROM chunks
WHERE tenant_id = $3
ORDER BY embedding <=> $1
LIMIT 50;
\`\`\`

Combine both rankings with reciprocal rank fusion, then send the top 50 candidates to a cross-encoder re-ranker and keep the best 5.

## Add a semantic cache in front

Many production queries are near-duplicates. A cache keyed on tenant and normalized query embedding, with a conservative similarity threshold, removes a large share of LLM calls without serving stale or cross-tenant answers.

## Measure it

1. Recall at 5 on an exact-match query set
2. Answer groundedness on a held-out eval set
3. Token cost per resolved query

> Retrieval quality is a ranking problem first and a generation problem second.
`,
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function getRelatedPosts(currentSlug: string, limit = 2): BlogPost[] {
  return blogPosts.filter((post) => post.slug !== currentSlug).slice(0, limit)
}
