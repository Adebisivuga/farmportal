/**
 * How to load a CMS photo with next/image. Payload serves uploads from this site under
 * /api/media/file/, which next.config allows as a local pattern, so those are resized and
 * converted per screen size. Vercel Blob URLs are allowed as a remote pattern. Anything else
 * is shown as-is rather than risk a broken image.
 */
export function mediaImage(url?: string | null): { src: string; unoptimized: boolean } | null {
  if (!url) return null
  if (url.startsWith('/')) return { src: url, unoptimized: !url.startsWith('/api/media/file/') }
  try {
    const u = new URL(url)
    if (u.pathname.startsWith('/api/media/file/')) return { src: `${u.pathname}${u.search}`, unoptimized: false }
    return { src: url, unoptimized: !u.hostname.endsWith('.public.blob.vercel-storage.com') }
  } catch {
    return null
  }
}
