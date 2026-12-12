export const SITE_NAME = 'FARE Farms'
/**
 * Env values pasted into Vercel can carry a trailing newline or slash. Payload adds
 * serverURL to its CSRF allowlist as-is, and a stray newline there makes it ignore the
 * admin login cookie on every save ("You are not allowed to perform this action").
 */
export const normalizeSiteUrl = (value?: string | null): string =>
  (value ?? '').trim().replace(/\/+$/, '')

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL) || 'http://localhost:3000'
export const POSITIONING = 'Rooted in Ancestral Knowledge. Growing Food Sovereignty.'
export const DESCRIPTION =
  'FARE Farms connects African-descended agricultural heritage, Indigenous land relationships, cultural foodways, and community-based growing practices to cultivate resilient and connected communities.'

/** Main navigation, from the redesign brief. */
export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Our Roots', href: '/our-roots' },
  { label: 'Learn', href: '/learn' },
  { label: 'Land & Gardens', href: '/land-and-gardens' },
  { label: 'Food & Culture', href: '/food-and-culture' },
  { label: 'Events & Community', href: '/events' },
  { label: 'Marketplace', href: '/marketplace' },
] as const

/** The full-screen menu: every main section plus Get Involved, each with a one-line preview. */
export const MENU = [
  { label: 'Home', href: '/', blurb: 'Start here — who we are and what we grow' },
  { label: 'Our Roots', href: '/our-roots', blurb: 'Our story, our values and the growers before us' },
  { label: 'Learn', href: '/learn', blurb: 'The Knowledge Library: crops, guides and heritage' },
  { label: 'Land & Gardens', href: '/land-and-gardens', blurb: 'Trillium Park and the gardens we tend' },
  { label: 'Food & Culture', href: '/food-and-culture', blurb: 'Recipes, foodways and stories held with care' },
  { label: 'Events & Community', href: '/events', blurb: 'Workshops, harvest days and gatherings' },
  { label: 'Marketplace', href: '/marketplace', blurb: 'Coming soon — from local growers and makers' },
  { label: 'Get Involved', href: '/get-involved', blurb: 'Volunteer, partner or share your knowledge' },
] as const

export type MenuHref = (typeof MENU)[number]['href']

/** Page content field (Menu photos) holding the photo shown beside each menu link. */
export const MENU_PHOTO_FIELDS = {
  '/': 'menuPhotoHome',
  '/our-roots': 'menuPhotoOurRoots',
  '/learn': 'menuPhotoLearn',
  '/land-and-gardens': 'menuPhotoLandGardens',
  '/food-and-culture': 'menuPhotoFoodCulture',
  '/events': 'menuPhotoEvents',
  '/marketplace': 'menuPhotoMarketplace',
  '/get-involved': 'menuPhotoGetInvolved',
} as const satisfies Record<MenuHref, string>

export type MenuPhotoField = (typeof MENU_PHOTO_FIELDS)[MenuHref]

export const RESOURCE_TYPE_LABELS: Record<string, string> = {
  article: 'Heritage article',
  guide: 'Guide',
  how_to: 'How-to',
  primer: 'Primer',
  story_series: 'Story series',
  research: 'Research',
  video: 'Video',
  download: 'Download',
  toolkit: 'Toolkit',
  crop: 'Crop profile',
}

export const EVENT_CATEGORY_LABELS: Record<string, string> = {
  workshop: 'Workshop',
  gathering: 'Gathering',
  volunteer: 'Volunteer',
  youth: 'Youth',
  consultation: 'Consultation',
}

export const PROJECT_STATUS_LABELS: Record<string, string> = {
  planning: 'Planning',
  in_development: 'In development',
  active: 'Active',
  seasonal: 'Seasonal',
  paused: 'Paused',
}

export const PRACTICE_LABELS: Record<string, string> = {
  soil: 'Soil',
  water: 'Water',
  biodiversity: 'Biodiversity',
  reciprocal_practice: 'Reciprocal practice',
  other: 'Other',
}

export const absoluteUrl = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
