import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { CurriculumInterestHub } from '@/components/site/curriculum-interest-hub'
import { SITE_CONFIG } from '@/lib/site-config'
import { CURRICULA, getModulesByCurriculum } from '@/lib/curriculum'
import emailCourse from '@/content/courses/five-day-prompt-to-system.json'

export const metadata: Metadata = {
  title: 'Courses · Practical AI Curricula, Free Lessons & Email Course',
  description:
    'Explore upcoming live AI workflow curricula without coding, start four free plain-English lessons today, or join the four-part email course.',
  alternates: { canonical: '/courses' },
}

const TEACHING_STANDARDS = [
  {
    code: '01 · Independent',
    title: 'Vendor-neutral',
    body: 'Zero paid sponsorships or affiliate placements. Recommendations change whenever a tool genuinely improves.',
  },
  {
    code: '02 · Tested',
    title: 'Built on real workflows',
    body: 'Every lesson focuses on everyday work such as writing, meeting prep, research, and safe team handoffs.',
  },
  {
    code: '03 · Accessible',
    title: 'Plain English first',
    body: 'Zero coding required to start. Technical tracks are separated cleanly so non-technical readers never hit jargon.',
  },
]

export default function CoursesPage() {
  const freeLessons = CURRICULA.map(curr => getModulesByCurriculum(curr.id)[0]).filter(Boolean)

  return (
    <div className="space-y-14">
      <PageHeader
        meta="Courses · Zero coding required to start"
        title="Learn practical AI workflows you can use today."
        description="Plain-English lessons, a short four-part email course, and upcoming live curricula built for non-technical operators, managers, founders, and technical leads."
      />

      {/* 1. Multi-Track Demand-Testing Hub (Zero Public Pricing) */}
      <CurriculumInterestHub />

      {/* 2. Free Preview Lessons */}
      <section className="space-y-5 border-t border-border pt-10">
        <div className="space-y-1">
          <p className="font-mono text-xs text-accent font-medium">Start Free Today</p>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
            Free lessons
          </h2>
        </div>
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

      {/* 3. Plain-English 4-Part Free Email Course */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start border-t border-border pt-10">
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
            Free email course
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Four short plain-English emails, one every two days, each focused on one workflow you
            can put to work the same day.
          </p>
          <ol className="space-y-2.5">
            {emailCourse.map((lesson, i) => (
              <li key={lesson.day} className="flex gap-3 text-sm">
                <span className="text-accent font-mono text-xs font-medium tabular-nums pt-0.5">
                  0{i + 1}
                </span>
                <span className="text-fg">{lesson.subject}</span>
              </li>
            ))}
          </ol>
        </div>
        <NewsletterSignup
          variant="stacked"
          source="courses-email-course"
          headline="Get the email course"
          sub="Free. Unsubscribe any time."
          buttonLabel="Start the course"
          placeholder="you@company.com"
          successMessage="You are in. The first lesson is on its way."
        />
      </section>

      {/* 4. Independent Teaching Standards + Private Team Training */}
      <section className="space-y-6 border-t border-border pt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 border border-border divide-y md:divide-y-0 md:divide-x divide-border bg-surface">
          {TEACHING_STANDARDS.map(item => (
            <div key={item.code} className="p-5 sm:p-6 space-y-1.5">
              <p className="font-mono text-[11px] text-accent font-medium">{item.code}</p>
              <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-fg">
                {item.title}
              </h3>
              <p className="text-xs text-muted leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="border border-border bg-bg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
              Training a whole team?
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Private live workshops and hands-on team clinics are tailored around your actual
              workflows and tools.
            </p>
          </div>
          <Button variant="outline" size="md" href={SITE_CONFIG.cal.speaking}>
            Private course for your team
          </Button>
        </div>
      </section>
    </div>
  )
}
