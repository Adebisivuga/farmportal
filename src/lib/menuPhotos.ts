import { MENU, MENU_PHOTO_FIELDS, type MenuHref } from './site'
import type { HomePageDoc, MediaDoc, PageContentDoc } from './types'

const firstPhoto = (gallery?: { image: MediaDoc }[] | null) => gallery?.find((g) => g?.image)?.image ?? null

/**
 * The photo beside each link in the pop-out menu. A photo chosen in Page content → Menu photos
 * wins; otherwise the page's own first gallery photo; otherwise the home hero image.
 */
export function buildMenuPhotos(home: HomePageDoc, pageContent: PageContentDoc): Record<MenuHref, MediaDoc | null> {
  const pageDefault: Partial<Record<MenuHref, MediaDoc | null | undefined>> = {
    '/our-roots': firstPhoto(pageContent.rootsGallery),
    '/land-and-gardens': firstPhoto(pageContent.landGardensGallery),
    '/food-and-culture': firstPhoto(pageContent.foodCultureGallery),
    '/events': firstPhoto(pageContent.eventsGallery),
    '/get-involved': pageContent.getInvolvedImage,
  }
  const fallback = home.heroImage ?? null
  return Object.fromEntries(
    MENU.map(({ href }) => [href, pageContent[MENU_PHOTO_FIELDS[href]] ?? pageDefault[href] ?? fallback]),
  ) as Record<MenuHref, MediaDoc | null>
}
