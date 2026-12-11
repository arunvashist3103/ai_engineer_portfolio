export const siteConfig = {
  name: "Your Name",
  tagline: "AI & Backend Systems",
  role: "Senior Backend & AI Engineer",
  description:
    "Senior Backend & AI Engineer building production-grade RAG pipelines, LangGraph multi-agent automations, and scalable Python/FastAPI backends for funded startups.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  email: "hello@example.com",
  bookingUrl: "https://cal.com/your-handle/15min",
  availability: "Available for Q1 2027 AI & Backend Sprints",
  social: {
    github: "https://github.com/your-handle",
    linkedin: "https://linkedin.com/in/your-handle",
  },
} as const

export const navLinks = [
  { label: "Case Studies", href: "/#case-studies" },
  { label: "Services", href: "/#services" },
  { label: "Architecture Notes", href: "/#notes" },
] as const
