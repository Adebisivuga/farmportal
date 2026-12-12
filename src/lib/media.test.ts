import { describe, expect, it } from 'vitest'

import { mediaImage } from './media'

describe('mediaImage', () => {
  it('turns an absolute Payload file URL into a local path next/image can optimize', () => {
    expect(mediaImage('https://www.farefarms.com/api/media/file/IMG_0798.jpg')).toEqual({
      src: '/api/media/file/IMG_0798.jpg',
      unoptimized: false,
    })
  })
  it('keeps encoded file names intact', () => {
    expect(mediaImage('https://www.farefarms.com/api/media/file/IMG_0215%20copy.jpg')?.src).toBe('/api/media/file/IMG_0215%20copy.jpg')
  })
  it('optimizes Vercel Blob URLs and leaves other hosts unoptimized', () => {
    expect(mediaImage('https://abc.public.blob.vercel-storage.com/x.jpg')?.unoptimized).toBe(false)
    expect(mediaImage('https://example.com/x.jpg')?.unoptimized).toBe(true)
  })
  it('returns null for a missing or invalid URL', () => {
    expect(mediaImage(null)).toBeNull()
    expect(mediaImage('not a url')).toBeNull()
  })
})
