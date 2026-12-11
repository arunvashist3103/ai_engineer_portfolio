import type { BlogPost } from "./blog-data"
import { siteConfig } from "./site-config"

export function generateBlogPostStructuredData(post: BlogPost, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: post.title,
    description: post.excerpt,
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    author: { "@type": "Person", name: post.author.name, url },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${url}/blog/${post.slug}` },
    articleSection: post.category,
    keywords: post.tags.join(", "),
    timeRequired: post.readTime,
  }
}

export function generateWebsiteStructuredData(url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    description: siteConfig.description,
    url,
  }
}

export function generatePersonStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: siteConfig.role,
    email: siteConfig.email,
    sameAs: [siteConfig.social.github, siteConfig.social.linkedin],
    knowsAbout: ["Retrieval-Augmented Generation", "LangGraph", "FastAPI", "PostgreSQL", "LLM Evaluation"],
  }
}
