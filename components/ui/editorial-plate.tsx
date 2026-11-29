import type { BlogTrack } from '@/lib/mdx'

export interface EditorialPlateSpec {
  src: string
  alt: string
  caption: string
}

export const EDITORIAL_PLATES: Record<
  'desk' | 'workflow' | 'seminar' | 'hardware',
  EditorialPlateSpec
> = {
  desk: {
    src: '/images/studio-desk.jpg',
    alt: 'Sunlit oak architectural desk with a geometric diagram notebook, deep green ceramic cup, and silver laptop',
    caption: 'Boulder Studio · Shared plain-text rules, architecture sketches, and calm daily systems.',
  },
  workflow: {
    src: '/images/workflow-flatlay.jpg',
    alt: 'Overhead flat-lay of four sequential diagram cards linked by brass pins beside a steel ruler on travertine stone',
    caption: 'Four-Stage Workflow Sequence · Intake context, right-sized routing, quality checks, and human sign-off.',
  },
  seminar: {
    src: '/images/seminar-room.jpg',
    alt: 'Sunlit timber and glass workshop room with linen notebooks arranged along a long wooden table',
    caption: 'Live Team Workshops · Hands-on workflow labs built around real Monday-morning bottlenecks.',
  },
  hardware: {
    src: '/images/sovereign-hardware.jpg',
    alt: 'Two minimalist brushed aluminum desktop compute nodes on warm travertine stone in natural daylight',
    caption: 'Private Compute & Smart Routing · Matching model size, memory bandwidth, and data boundaries.',
  },
}

export function getPlateForPost(slug: string, track?: BlogTrack): EditorialPlateSpec {
  if (/training|workshop|teach|agency|hire|culture/i.test(slug)) {
    return EDITORIAL_PLATES.seminar
  }
  if (track === 'models-rigs' || /hardware|mac-studio|tailscale|local|open-weight/i.test(slug)) {
    return EDITORIAL_PLATES.hardware
  }
  if (track === 'small-business') {
    return EDITORIAL_PLATES.workflow
  }
  return EDITORIAL_PLATES.desk
}

export function EditorialPlate({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[16/8]',
  priority = false,
}: {
  src: string
  alt: string
  caption?: string
  aspectClass?: string
  priority?: boolean
}) {
  return (
    <figure className="m-0 overflow-hidden rounded-md border border-border bg-bg">
      <div className={`w-full overflow-hidden bg-surface-elevated ${aspectClass}`}>
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </div>
      {caption && (
        <figcaption className="px-4 py-2.5 border-t border-border font-mono text-[11px] text-muted leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
