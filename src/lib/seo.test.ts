import { describe, expect, it } from 'vitest'

import { DEFAULT_SHARE_IMAGE, pageMetadata } from './seo'
import type { MediaDoc } from './types'

const photo = { id: 45, url: 'https://www.farefarms.com/api/media/file/IMG_5379.jpg', alt: 'Group photo', width: 2400, height: 1800, mimeType: 'image/jpeg' } as MediaDoc

describe('pageMetadata', () => {
  it('sets the canonical address and a large share card with the page photo', () => {
    const m = pageMetadata({ title: 'Get Involved', description: 'Volunteer.', path: '/get-involved', image: photo })
    expect(m.alternates).toEqual({ canonical: '/get-involved' })
    expect(m.openGraph).toMatchObject({ title: 'Get Involved — FARE Farms', url: '/get-involved', images: [{ url: photo.url, width: 2400, height: 1800, alt: 'Group photo' }] })
    expect(m.twitter).toMatchObject({ card: 'summary_large_image', images: [photo.url] })
  })
  it('falls back to the default share image and site description', () => {
    const m = pageMetadata({ path: '/', description: null })
    expect(m.title).toBeUndefined()
    expect(m.openGraph).toMatchObject({ images: [DEFAULT_SHARE_IMAGE] })
    expect(typeof m.description).toBe('string')
  })
  it('ignores non-image media such as PDFs', () => {
    const pdf = { ...photo, mimeType: 'application/pdf' } as MediaDoc
    expect(pageMetadata({ path: '/learn/x', image: pdf }).openGraph).toMatchObject({ images: [DEFAULT_SHARE_IMAGE] })
  })
})
