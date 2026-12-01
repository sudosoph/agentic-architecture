import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { SITE_CONFIG } from '@/lib/site-config'
import { CURRICULA, getModulesByCurriculum } from '@/lib/curriculum'
import emailCourse from '@/content/courses/five-day-prompt-to-system.json'

export const metadata: Metadata = {
  title: 'Courses · Free AI Workflow Lessons & Email Course',
  description:
    'Free lessons on choosing AI models, building vs. buying tools, reliable AI setups, and running models yourself, plus a free four-part email course.',
  alternates: { canonical: '/courses' },
}

export default function CoursesPage() {
  const freeLessons = CURRICULA.map(curr => getModulesByCurriculum(curr.id)[0]).filter(Boolean)

  return (
    <div className="space-y-14">
      <PageHeader
        meta="Courses"
        title="Learn to build AI workflows your team can run."
        description="Start with four free lessons and a short email course. A live cohort is in development."
      />

      <section className="space-y-5">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
          Free lessons
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {freeLessons.map(m => (
            <Link key={m.slug} href={`/courses/${m.slug}`} className="group block">
              <Card interactive className="p-6 h-full flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg group-hover:text-accent transition-colors text-balance">
                    {m.frontmatter.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed text-pretty">
                    {m.frontmatter.summary}
                  </p>
                </div>
                <span className="text-xs font-medium text-fg group-hover:text-accent">
                  Read lesson · {m.frontmatter.durationMinutes} min →
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start border-t border-border pt-10">
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
            Free email course
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Four short emails, one every two days, each with a template you can use the same day.
          </p>
          <ol className="space-y-2.5">
            {emailCourse.map((lesson, i) => (
              <li key={lesson.day} className="flex gap-3 text-sm">
                <span className="text-accent font-medium tabular-nums">{i + 1}.</span>
                <span className="text-fg">{lesson.subject}</span>
              </li>
            ))}
          </ol>
        </div>
        <NewsletterSignup
          source="courses-email-course"
          headline="Get the email course"
          sub="Free. Unsubscribe any time."
          buttonLabel="Start the course"
          placeholder="you@company.com"
          successMessage="You're in. The first lesson is on its way."
        />
      </section>

      <section className="rounded-lg border border-border bg-surface p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-xl">
          <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
            Coming next: a live cohort
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            I&apos;m developing a four-week live course for team leads and builders. Email course
            subscribers hear first. Training a whole team now? I run private versions.
          </p>
        </div>
        <Button variant="outline" size="md" href={SITE_CONFIG.cal.speaking}>
          Private course for your team
        </Button>
      </section>

      <details id="syllabus" className="group rounded-lg border border-border bg-surface p-5 sm:p-6 scroll-mt-24">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
              Full syllabus
            </h2>
            <p className="text-xs text-muted mt-0.5">
              All 20 planned lessons. The four free lessons are complete; the rest are previews.
            </p>
          </div>
          <span className="font-mono text-xs text-muted group-open:rotate-180 transition-transform">
            ▼
          </span>
        </summary>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-5 mt-5 border-t border-border">
          {CURRICULA.map(curr => (
            <div key={curr.id} className="space-y-2">
              <h3 className="text-sm font-semibold text-fg">{curr.title}</h3>
              <ul className="divide-y divide-border border-y border-border">
                {getModulesByCurriculum(curr.id).map(m => (
                  <li key={m.slug} className="py-2 flex items-center justify-between gap-3">
                    <Link
                      href={`/courses/${m.slug}`}
                      className="text-xs text-fg hover:text-accent transition-colors"
                    >
                      {m.frontmatter.title}
                    </Link>
                    <span
                      className={`text-[11px] shrink-0 ${
                        m.frontmatter.unlocked ? 'text-accent font-semibold' : 'text-muted'
                      }`}
                    >
                      {m.frontmatter.unlocked ? 'Free' : 'Preview'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </details>
    </div>
  )
}
