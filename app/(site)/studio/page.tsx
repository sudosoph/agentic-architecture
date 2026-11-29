import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { StudioInbox } from '@/components/site/studio-inbox'
import pendingRepliesData from '@/content/queue/pending-replies.json'
import radarLatestData from '@/content/queue/radar-latest.json'
import editorialCalendarData from '@/content/queue/editorial-calendar.json'
import dailyPresenceData from '@/content/queue/daily-presence.json'
import topicBacklogData from '@/content/queue/topic-backlog.json'
import { blogPosts } from '@/lib/blog-manifest.generated'
import type { DiscoverableTopic } from '@/lib/studio-repurposer'

export const metadata: Metadata = {
  title: 'Owner Studio · Restricted Access',
  robots: {
    index: false,
    follow: false,
  },
}

export default function StudioPage() {
  const isLocal = process.env.NODE_ENV !== 'production'
  const initialReplies =
    isLocal && Array.isArray(pendingRepliesData)
      ? (pendingRepliesData as Parameters<typeof StudioInbox>[0]['initialReplies'])
      : []
  const initialRadar = isLocal && Array.isArray(radarLatestData?.items) ? radarLatestData.items : []
  const initialCalendar =
    isLocal && Array.isArray(editorialCalendarData) ? editorialCalendarData : []
  const initialPresence =
    isLocal && Array.isArray(dailyPresenceData?.peerThreads) ? dailyPresenceData.peerThreads : []
  const initialTopics =
    isLocal && Array.isArray(topicBacklogData) ? (topicBacklogData as DiscoverableTopic[]) : []
  const initialPosts = isLocal
    ? blogPosts
        .filter(p => !p.frontmatter.draft)
        .map(p => ({
          slug: p.slug,
          title: p.frontmatter.title,
          description: p.frontmatter.description,
          track: p.frontmatter.track || 'engineering',
          briefing: Array.isArray(p.frontmatter.briefing) ? p.frontmatter.briefing : [],
        }))
    : []

  return (
    <div className="space-y-10">
      <PageHeader
        meta={isLocal ? 'Owner Workbench · Local Dev Mode' : 'Restricted Owner Access'}
        title="Agentic Architect Owner Studio"
        description="Built around Search, Attention, and Word of Mouth: turn benchmark surprises and workflow reroutes into 7-channel drafts, shareable Swiss Studio infographics, 6-slide LinkedIn PDF carousels, and faceless conceptual motion videos."
      />
      <StudioInbox
        initialReplies={initialReplies}
        initialRadar={initialRadar}
        initialCalendar={initialCalendar}
        initialPresence={initialPresence}
        initialTopics={initialTopics}
        initialPosts={initialPosts}
        requireAuth={!isLocal}
      />
    </div>
  )
}
