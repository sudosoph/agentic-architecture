export type OfferSegment = 'editorial' | 'courses' | 'workshops' | 'advisory'

export const VALID_SEGMENTS: readonly OfferSegment[] = [
  'editorial',
  'courses',
  'workshops',
  'advisory',
]

export const RESEND_SEGMENTS: Record<OfferSegment, string> = {
  editorial: '7ba909fe-7a01-4149-9528-da9fbfb67350', // Editorial Weekly
  courses: '34dea4fc-6521-4c1d-a496-208bb8490f90', // Courses & Builders
  workshops: '143405e8-439c-4c9c-ac15-8099a66eb1a1', // Executive & Team Workshops
  advisory: '143405e8-439c-4c9c-ac15-8099a66eb1a1', // Executive & Team Workshops
}

export const SEGMENT_REDIRECTS: Record<OfferSegment, string> = {
  courses: '/courses?segmented=courses',
  workshops: '/teaching?segmented=workshops',
  advisory: '/work-with-me?segmented=advisory',
  editorial: '/blog?segmented=editorial',
}

export const SEGMENT_LABELS: Record<OfferSegment, string> = {
  editorial: 'Editorial Weekly (Start-Here Field Guide only)',
  courses: 'Courses & Builders (4-Part Builder Crash Course)',
  workshops: 'Team Workshops & Speaking (Start-Here Field Guide only)',
  advisory: 'Executive Strategy & Diagnostics (Start-Here Field Guide only)',
}

export function isValidSegment(val: unknown): val is OfferSegment {
  return typeof val === 'string' && (VALID_SEGMENTS as readonly string[]).includes(val)
}

export function inferSegmentFromSource(source: string, refererOrPath = ''): OfferSegment {
  const haystack = `${source} ${refererOrPath}`.toLowerCase()

  if (
    haystack.includes('skool-waitlist') ||
    haystack.includes('track:') ||
    haystack.includes('cohort') ||
    haystack.includes('course') ||
    haystack.includes('academy') ||
    haystack.includes('starter-kit') ||
    haystack.includes('masterclass') ||
    haystack.includes('builder')
  ) {
    return 'courses'
  }

  if (
    haystack.includes('teaching') ||
    haystack.includes('bsw') ||
    haystack.includes('speaking') ||
    haystack.includes('workshop')
  ) {
    return 'workshops'
  }

  if (
    haystack.includes('work-with-me') ||
    haystack.includes('fractional') ||
    haystack.includes('diagnostic') ||
    haystack.includes('scoping') ||
    haystack.includes('audit')
  ) {
    return 'advisory'
  }

  return 'editorial'
}
