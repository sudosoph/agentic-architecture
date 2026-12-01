import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { CURRICULA, getModulesByCurriculum } from '@/lib/curriculum'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'AI Workflow Foundations · Free Lessons & Email Course',
  description:
    'Free plain-English lessons for operators, founders, and team leads covering model selection, build vs. buy, reliable AI setups, and running models privately.',
  alternates: { canonical: '/academy' },
}

const ACADEMY_FAQS = [
  {
    q: 'Do non-technical founders, managers, and operators need coding experience?',
    a: 'No. Every lesson is written in plain English: choosing the right model for each job, setting clear data boundaries, building shared folder workflows, and reviewing outputs safely without writing code.',
  },
  {
    q: 'What is available right now?',
    a: 'Four complete free lessons and a free four-part email course on /courses. A live cohort is in development, and email course subscribers will hear first when dates are set.',
  },
  {
    q: 'Can we bring this training to an entire team or department?',
    a: 'Yes. Organizations book private half-day or full-day team workshops via /teaching or scoped build sprints via /work-with-me.',
  },
]

export default function AcademyPage() {
  const freeLessons = CURRICULA.map(curr => getModulesByCurriculum(curr.id)[0]).filter(Boolean)

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Course',
        '@id': `${SITE_CONFIG.siteUrl}/academy#course`,
        name: 'Applied AI Workflow Foundations',
        description:
          'Plain-English lessons and a four-part email course covering model selection, build vs. buy decisions, workflow setup, and private open-weight models.',
        provider: {
          '@type': 'Organization',
          '@id': `${SITE_CONFIG.siteUrl}/#organization`,
          name: SITE_CONFIG.siteName,
          url: SITE_CONFIG.siteUrl,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: ACADEMY_FAQS.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ld).replace(/</g, '\\u003c'),
        }}
      />
      <div className="space-y-14">
        <div className="space-y-4">
          <PageHeader
            meta="Foundations · Free Lessons"
            title="AI Workflow Foundations for Operators & Team Leads"
            description="Move past blank chat tabs and build shared workflows your team can actually run, without needing to write code."
          />

          <div className="flex flex-wrap gap-3 pt-1">
            <Button variant="primary" size="md" href="/courses/1-1-2026-ai-landscape-model-matrix">
              Start Lesson 1 Free
            </Button>
            <Button variant="outline" size="md" href="/courses">
              See All Free Courses
            </Button>
          </div>
        </div>

        <section className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg">
            Four free lessons
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {freeLessons.map(mod => (
              <Link key={mod.slug} href={`/courses/${mod.slug}`} className="group block">
                <Card interactive className="p-5 h-full flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <h3 className="text-base font-semibold text-fg group-hover:text-accent transition-colors">
                      {mod.frontmatter.title}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed">{mod.frontmatter.summary}</p>
                  </div>
                  <span className="text-xs font-medium text-fg group-hover:text-accent pt-2 border-t border-border">
                    Read lesson · {mod.frontmatter.durationMinutes} min →
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <NewsletterSignup
          source="courses-email-course"
          headline="Get the free 4-part email course"
          sub="One practical note every two days, with templates you can use immediately."
          buttonLabel="Start the course"
          placeholder="you@company.com"
          successMessage="You are in. The first lesson is on its way."
        />

        <section className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg">
            Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ACADEMY_FAQS.map(faq => (
              <Card key={faq.q} className="p-6 space-y-2">
                <h3 className="text-sm font-semibold text-fg leading-snug">{faq.q}</h3>
                <p className="text-xs text-muted leading-relaxed">{faq.a}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
