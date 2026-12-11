import Link from "next/link"
import { navLinks, siteConfig } from "@/lib/site-config"

export function Footer() {
  return (
    <footer className="border-t border-border/60 px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          {`© ${new Date().getFullYear()} ${siteConfig.name}`}
          <span className="mx-2 text-border" aria-hidden="true">
            /
          </span>
          <span className="font-mono text-xs">{siteConfig.role}</span>
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
