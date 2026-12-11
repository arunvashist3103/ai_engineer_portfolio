"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Calendar } from "lucide-react"
import { cn } from "@/lib/utils"
import { navLinks, siteConfig } from "@/lib/site-config"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        isScrolled || isMobileMenuOpen
          ? "border-b border-border/60 bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span className="truncate font-semibold tracking-tight">{siteConfig.name}</span>
          <span className="hidden rounded-md border border-border bg-secondary/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline">
            {siteConfig.tagline}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/#book"
            className="hidden items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:inline-flex"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book a 15-Min Call
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-card/60 transition-colors hover:bg-secondary md:hidden"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <span className="flex w-5 flex-col gap-1.5">
              <span
                className={cn(
                  "h-0.5 w-5 bg-foreground transition-transform duration-300",
                  isMobileMenuOpen && "translate-y-2 rotate-45",
                )}
              />
              <span className={cn("h-0.5 w-5 bg-foreground transition-opacity", isMobileMenuOpen && "opacity-0")} />
              <span
                className={cn(
                  "h-0.5 w-5 bg-foreground transition-transform duration-300",
                  isMobileMenuOpen && "-translate-y-2 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className={cn("border-t border-border/60 px-4 pb-4 md:hidden", !isMobileMenuOpen && "hidden")}>
        <ul className="flex flex-col gap-1 pt-3">
          {navLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded-md px-3 py-3 text-sm text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/#book"
          onClick={() => setIsMobileMenuOpen(false)}
          className="mt-3 flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          Book a 15-Min Call
        </Link>
      </div>
    </header>
  )
}
