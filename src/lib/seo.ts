import type { Metadata } from 'next'

import { DESCRIPTION, POSITIONING, SITE_NAME } from './site'
import type { MediaDoc } from './types'

/** Used when a page has no photo of its own: Kor's community learning session group photo, 1200 × 630. */
export const DEFAULT_SHARE_IMAGE = {
  url: '/og-default.jpg',
  width: 1200,
  height: 630,
  alt: 'Participants in a FARE Farms community learning session pose together in the garden, with the Vancouver skyline behind them.',
}

type ShareImage = { url: string; width?: number; height?: number; alt?: string }

export function shareImage(media?: MediaDoc | null): ShareImage {
  if (!media?.url || (media.mimeType && !media.mimeType.startsWith('image/'))) return DEFAULT_SHARE_IMAGE
  return { url: media.url, width: media.width ?? undefined, height: media.height ?? undefined, alt: media.alt ?? '' }
}

/**
 * Title, description, canonical address and share card (Open Graph and X) for one page.
 * A page's own openGraph replaces the layout's, so the shared fields are repeated here.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title?: string
  description?: string | null
  path: string
  image?: MediaDoc | null
}): Metadata {
  const desc = description || DESCRIPTION
  const shareTitle = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — ${POSITIONING}`
  const img = shareImage(image)
  return {
    ...(title ? { title } : {}),
    description: desc,
    alternates: { canonical: path },
    openGraph: { siteName: SITE_NAME, locale: 'en_CA', type: 'website', url: path, title: shareTitle, description: desc, images: [img] },
    twitter: { card: 'summary_large_image', title: shareTitle, description: desc, images: [img.url] },
  }
}
