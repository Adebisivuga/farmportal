import { describe, expect, it } from 'vitest'

import { buildMenuPhotos } from './menuPhotos'
import type { MediaDoc } from './types'

const photo = (id: number) => ({ id, url: `/api/media/file/${id}.jpg`, alt: `photo ${id}` }) as unknown as MediaDoc

describe('buildMenuPhotos', () => {
  const home = { heroImage: photo(42) }
  const pageContent = {
    rootsGallery: [{ image: photo(1) }],
    landGardensGallery: [{ image: photo(15) }],
    foodCultureGallery: [{ image: photo(46) }],
    eventsGallery: [{ image: photo(1) }],
    getInvolvedImage: photo(45),
    menuPhotoEvents: photo(25),
  }

  it('prefers the photo chosen in Menu photos', () => {
    expect(buildMenuPhotos(home, pageContent)['/events']).toEqual(photo(25))
  })
  it("falls back to the page's first gallery photo or its own image", () => {
    const photos = buildMenuPhotos(home, pageContent)
    expect(photos['/our-roots']).toEqual(photo(1))
    expect(photos['/land-and-gardens']).toEqual(photo(15))
    expect(photos['/get-involved']).toEqual(photo(45))
  })
  it('uses the home hero image for pages without photos', () => {
    const photos = buildMenuPhotos(home, pageContent)
    expect(photos['/']).toEqual(photo(42))
    expect(photos['/learn']).toEqual(photo(42))
    expect(photos['/marketplace']).toEqual(photo(42))
  })
  it('returns null everywhere when nothing is set', () => {
    expect(Object.values(buildMenuPhotos({}, {})).every((p) => p === null)).toBe(true)
  })
})
