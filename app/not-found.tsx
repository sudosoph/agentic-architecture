import Link from 'next/link'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-bg sm:py-6 sm:px-4 md:px-6">
      <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col bg-surface border-y sm:border border-border shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <Nav />
        <main className="flex-1 w-full px-6 sm:px-8 py-20 flex flex-col items-center justify-center text-center space-y-4">
          <p className="font-mono text-xs font-medium text-muted tabular-nums">Error 404</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-fg">
            Page not found
          </h1>
          <p className="text-sm text-muted max-w-md leading-relaxed">
            The essay or guide you requested may have moved. Browse all published writing or return
            to the homepage.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button variant="primary" size="md" href="/">
              Return Home
            </Button>
            <Link
              href="/blog"
              className="text-sm font-medium text-fg underline underline-offset-3 decoration-border hover:decoration-fg px-3 py-2"
            >
              Browse Writing
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}
