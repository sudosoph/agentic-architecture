import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'About Sophia Stein',
  description:
    'AI engineer and systems architect in Boulder, CO. I lead AI workshops for engineering and business teams and help companies build AI systems they own.',
  alternates: {
    canonical: '/about',
  },
}

const WHERE_TO_START = [
  {
    title: 'Read the writing',
    detail: 'Field notes on choosing models, designing workflows, and running AI privately.',
    href: '/blog',
    cta: 'Browse essays',
  },
  {
    title: 'Read the free book',
    detail: 'The Sovereign Stack: twelve chapters on open models, private hardware, and costs.',
    href: '/sovereign-stack',
    cta: 'Open the book',
  },
  {
    title: 'Work together',
    detail: 'Fractional AI leadership, a two-week diagnostic, or a hands-on team workshop.',
    href: '/work-with-me',
    cta: 'See how I help',
  },
]

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <PageHeader
        meta="Boulder, Colorado"
        title="Sophia Stein"
        description="I'm an AI engineer and systems architect. I help companies figure out where AI should change their work, then build systems their own teams can run."
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7 space-y-4 text-base text-muted leading-relaxed text-pretty">
          <p className="text-fg">
            I currently lead AI workshops for engineering and business teams at Google. I&apos;ve
            also worked on enterprise software strategy at McKinsey, and I studied Computer Science
            at Columbia.
          </p>
          <p>
            My focus is the gap between what new AI can actually do and what organizations run day
            to day. Capabilities shift every few weeks, yet most companies either stay stuck in
            demos or bolt an AI tool onto an unchanged process. I help leadership and engineering
            teams see what has genuinely become possible, rethink the workflows that matter most,
            and ship dependable systems their own people understand and own.
          </p>
          <p>
            Each week I test new models on real tasks and write up what holds up. I also publish{' '}
            <Link
              href="/sovereign-stack"
              className="text-fg underline underline-offset-3 decoration-border hover:decoration-fg"
            >
              The Sovereign Stack
            </Link>
            , a free book on running AI privately, and I teach university and executive courses on
            applied AI.
          </p>
        </div>

        <Card className="lg:col-span-5 p-6 space-y-4 bg-bg">
          <p className="text-xs font-semibold text-fg">At a glance</p>
          <dl className="space-y-2.5 text-sm leading-relaxed">
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Based in</dt>
              <dd className="font-medium text-fg text-right">Boulder, CO</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Currently</dt>
              <dd className="font-medium text-fg text-right">Leading AI workshops, Google</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Earlier</dt>
              <dd className="font-medium text-fg text-right">McKinsey</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Education</dt>
              <dd className="font-medium text-fg text-right">CS, Columbia University</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Teaching</dt>
              <dd className="font-medium text-fg text-right">
                <Link href="/teaching" className="hover:text-accent underline underline-offset-3">
                  Adjunct &amp; visiting lecturer
                </Link>
              </dd>
            </div>
          </dl>
        </Card>
      </section>

      <section className="space-y-3 pt-6 border-t border-border max-w-2xl">
        <h2 className="font-display text-xl font-semibold tracking-[-0.024em] text-fg">
          Editorial independence
        </h2>
        <p className="text-sm sm:text-base text-muted leading-relaxed">
          Everything published on Agentic Architect is written independently. I do not take paid
          placements, hidden affiliate links, or vendor sponsorships in essays. When a free or
          low-cost tool like Zapier or Make is the smarter choice over self-hosting, I say so
          plainly.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium">
          <a
            href={SITE_CONFIG.substackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg hover:text-accent underline underline-offset-3 decoration-border"
          >
            Substack →
          </a>
          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg hover:text-accent underline underline-offset-3 decoration-border"
          >
            LinkedIn →
          </a>
          <Link
            href="/rss.xml"
            className="text-fg hover:text-accent underline underline-offset-3 decoration-border"
          >
            RSS Feed →
          </Link>
        </div>
      </section>

      <section className="space-y-4 pt-6 border-t border-border">
        <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.024em] text-fg">
          Where to start
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {WHERE_TO_START.map(item => (
            <Link key={item.title} href={item.href} className="group block">
              <Card interactive className="p-5 h-full flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <h3 className="font-display text-base font-semibold tracking-[-0.018em] text-fg group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
                </div>
                <span className="text-xs font-medium text-fg group-hover:text-accent">
                  {item.cta} →
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <NewsletterSignup source="about-page" />
    </div>
  )
}
