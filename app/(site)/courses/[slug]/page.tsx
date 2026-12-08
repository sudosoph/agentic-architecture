import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import {
  getAllCurriculumModules,
  getModulesByCurriculum,
  getPublicModuleView,
} from '@/lib/curriculum'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { SITE_CONFIG } from '@/lib/site-config'
import { LESSON_EXTRAS } from '@/lib/lesson-extras'
import { EditorialPlate } from '@/components/ui/editorial-plate'
import { LessonTemplateCard } from '@/components/site/lesson-template-card'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const view = getPublicModuleView(slug)
  if (!view) return {}
  return {
    title: `Module ${view.frontmatter.moduleCode}: ${view.frontmatter.title} · ${view.curriculum.number}`,
    description: view.frontmatter.summary,
    alternates: { canonical: `/courses/${slug}` },
    robots: { index: true, follow: true },
  }
}

export function generateStaticParams() {
  return getAllCurriculumModules()
    .filter(m => m.frontmatter.unlocked)
    .map(m => ({ slug: m.slug }))
}

export default async function CourseModulePage({ params }: Props) {
  const { slug } = await params
  const view = getPublicModuleView(slug)
  if (!view) notFound()
  if (!view.frontmatter.unlocked) {
    redirect('/courses#tracks')
  }

  const { frontmatter, curriculum, html, toc } = view
  const freeLessons = getAllCurriculumModules().filter(m => m.frontmatter.unlocked)
  const railModules = frontmatter.unlocked ? freeLessons : getModulesByCurriculum(curriculum.id)
  const canonicalUrl = `${SITE_CONFIG.siteUrl}/courses/${slug}`
  const extras = LESSON_EXTRAS[slug]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LearningResource',
        '@id': `${canonicalUrl}#lesson`,
        name: `Module ${frontmatter.moduleCode}: ${frontmatter.title}`,
        description: frontmatter.summary,
        url: canonicalUrl,
        learningResourceType: 'Lesson',
        isAccessibleForFree: true,
        author: {
          '@type': 'Person',
          '@id': `${SITE_CONFIG.siteUrl}/#person`,
          name: SITE_CONFIG.authorName,
        },
        isPartOf: {
          '@type': 'Course',
          name: `${curriculum.number}: ${curriculum.title}`,
          url: `${SITE_CONFIG.siteUrl}/courses`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_CONFIG.siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Courses',
            item: `${SITE_CONFIG.siteUrl}/courses`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: `Module ${frontmatter.moduleCode}: ${frontmatter.title}`,
            item: canonicalUrl,
          },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <article
        data-article-slug={`course:${slug}`}
        data-reading-minutes={frontmatter.durationMinutes}
        className="space-y-12"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted tabular-nums">
              <Badge variant={frontmatter.unlocked ? 'online' : 'tag'}>
                {frontmatter.unlocked ? 'Free Lesson' : 'Lesson Preview'}
              </Badge>
              <span>
                {frontmatter.durationMinutes} min read
              </span>
            </div>
            <Link href="/courses" className="text-xs font-medium text-muted hover:text-fg">
              ← All courses
            </Link>
          </div>

          <PageHeader
            meta={`Free Lesson · ${frontmatter.durationMinutes} min read`}
            title={frontmatter.title}
            description={frontmatter.summary}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 min-w-0 space-y-8">
            <div className="briefing-box space-y-3">
              <p className="text-xs font-semibold text-fg">What You Build &amp; Master</p>
              <ul className="space-y-1.5 text-sm text-fg/90">
                {frontmatter.learningOutcomes.map(outcome => (
                  <li key={outcome} className="flex items-start gap-2.5">
                    <span className="text-muted select-none">·</span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted pt-2 border-t border-border">
                Deliverable artifact: <strong className="text-fg">{frontmatter.artifact}</strong>
              </p>
            </div>

            {toc.length > 1 && (
              <Card className="p-5 space-y-2">
                <p className="text-xs font-semibold text-fg">In this module</p>
                <ul className="space-y-1.5 text-sm">
                  {toc.map(item => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="text-muted hover:text-fg">
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {slug === '1-1-2026-ai-landscape-model-matrix' && (
              <Card className="p-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-fg">
                    Prefer slide format? Open the presentation deck
                  </p>
                  <p className="text-xs text-muted">
                    Keyboard-navigable HTML slide deck for executive briefings and team reviews.
                  </p>
                </div>
                <a
                  href="/slides/curriculum-01-models-and-landscape"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="press-scale inline-flex items-center justify-center rounded-md border border-border bg-surface px-3.5 py-2 text-xs font-medium text-fg hover:border-fg/45 shrink-0"
                >
                  Open Slide Deck
                </a>
              </Card>
            )}

            {extras?.exhibit && (
              <EditorialPlate
                src={extras.exhibit.src}
                alt={extras.exhibit.alt}
                caption={extras.exhibit.caption}
                aspectClass="aspect-[16/9]"
                priority
              />
            )}

            {html && (
              <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: html }} />
            )}

            {extras?.template && (
              <LessonTemplateCard
                slug={slug}
                title={extras.template.title}
                subtitle={extras.template.subtitle}
                whereToUse={extras.template.whereToUse}
                body={extras.template.body}
              />
            )}

            {!frontmatter.unlocked && (
              <Card className="p-6 space-y-3 bg-bg">
                <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
                  This lesson is a preview
                </h2>
                <p className="text-sm text-muted leading-relaxed">
                  The full lesson is still being written. Get the free email course to hear when new
                  lessons and the live cohort open.
                </p>
                <NewsletterSignup
                  source={`course-module:${slug}`}
                  variant="inline"
                  buttonLabel="Get the email course"
                  placeholder="you@company.com"
                  successMessage="You are in. The first email is on its way."
                />
              </Card>
            )}

            <div className="border border-border bg-bg p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-[11px] font-medium text-accent">
                  {extras ? `Next Step · ${extras.trackCode}` : 'Next Step'}
                </p>
                <p className="text-sm font-semibold text-fg">
                  {extras
                    ? `Interested in the live cohort for ${extras.trackTitle}?`
                    : 'Explore upcoming live curricula'}
                </p>
                <p className="text-xs text-muted leading-relaxed">
                  Inspect the draft syllabus and join the interest list to help choose which track
                  opens first.
                </p>
              </div>
              <Button variant="primary" size="sm" href="/courses#tracks" className="shrink-0">
                Inspect live tracks →
              </Button>
            </div>
          </div>

          {/* Lesson Navigation Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <Card className="p-5 space-y-4">
              <div>
                <p className="text-xs font-medium text-muted">
                  {frontmatter.unlocked ? 'Free Lessons' : curriculum.number}
                </p>
                <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg mt-0.5">
                  {frontmatter.unlocked ? 'All 4 free lessons' : curriculum.title}
                </h2>
              </div>

              <ul className="divide-y divide-border border-t border-border">
                {railModules.map(item => {
                  const active = item.slug === slug
                  return (
                    <li key={item.slug} className="py-2.5">
                      <Link
                        href={`/courses/${item.slug}`}
                        className={`block space-y-1 ${
                          active ? 'text-fg font-semibold' : 'text-muted hover:text-fg'
                        }`}
                      >
                        <p className="text-xs text-fg leading-snug">{item.frontmatter.title}</p>
                        <p className="text-[11px] text-muted tabular-nums">
                          {item.frontmatter.durationMinutes} min read
                        </p>
                      </Link>
                    </li>
                  )
                })}
              </ul>

              <div className="pt-2 border-t border-border flex flex-col gap-2">
                <Button variant="outline" size="sm" href="/courses">
                  All courses &amp; email course
                </Button>
              </div>
            </Card>
          </aside>
        </div>
      </article>
    </>
  )
}
