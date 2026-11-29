import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { StudioInbox } from '@/components/site/studio-inbox'
import pendingRepliesData from '@/content/queue/pending-replies.json'
import radarLatestData from '@/content/queue/radar-latest.json'
import editorialCalendarData from '@/content/queue/editorial-calendar.json'
import dailyPresenceData from '@/content/queue/daily-presence.json'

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

  return (
    <div className="space-y-10">
      <PageHeader
        meta={isLocal ? 'Owner Workbench · Local Dev Mode' : 'Restricted Owner Access'}
        title="Agentic Architect Owner Studio"
        description="Restricted to the repository owner. Authenticate with a write-scoped GitHub token or Studio passcode to view upcoming scheduled posts, sync incoming Substack comments, draft human replies, and cross-post."
      />
      <StudioInbox
        initialReplies={initialReplies}
        initialRadar={initialRadar}
        initialCalendar={initialCalendar}
        initialPresence={initialPresence}
        requireAuth={!isLocal}
      />
    </div>
  )
}
