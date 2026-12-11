import Link from "next/link"

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="flex max-w-lg flex-col items-center gap-6 text-center">
        <p className="font-mono text-sm text-primary">404_NOT_FOUND</p>
        <h1 className="text-3xl font-semibold tracking-tight">This page doesn&apos;t exist.</h1>
        <p className="text-muted-foreground">It may have moved. Head back to the case studies or book a call.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Back to Home
          </Link>
          <Link href="/#book" className="rounded-md border border-border px-5 py-2.5 text-sm font-medium hover:bg-secondary">
            Book a 15-Min Call
          </Link>
        </div>
      </div>
    </main>
  )
}
