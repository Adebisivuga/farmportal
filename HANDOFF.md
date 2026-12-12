# FARE Farms handoff

Updated 12 December 2026.

## Site and deployment

FARE Farms is an Afro-Indigenous-centred agricultural heritage and land stewardship site for Afro Van Connect and FARE Farms.

- Production: https://www.farefarms.com
- Admin: https://www.farefarms.com/admin
- Stack: Next.js 16, Payload CMS 3.82, Postgres (Neon) and Vercel Blob
- Repository: https://github.com/Adebisivuga/farmportal (branch `main`)
- Vercel project: `farmportal` in the `farefarms` team

**How to deploy.** The GitHub repository is not connected to the Vercel project, so pushing to `main` does not deploy. Deploy from a checkout of `main` with the Vercel CLI: `vercel --prod` in the project folder. The build runs `payload migrate` before `next build`, so new migrations apply automatically. `.vercelignore` keeps local `.env` files and working folders out of the upload.

## What changed in this handoff

| Change | Commit |
| --- | --- |
| Fixed admin saves being refused ("You are not allowed to perform this action") | `e3f8fd2` |
| Shared gallery renderer for Our Roots, Land and Gardens, Food and Culture and Events; Get Involved featured image field (migration `20261211_094216`) | `e3f8fd2` |
| `.vercelignore` for CLI deploys | `60b9d13` |
| Removed the scrolling focus band under the home hero | `9175943` |
| Menu panel shows a real photo instead of the sprout placeholder | `5212b10` |
| Each menu link has its own photo, editable under Page content → Menu photos (migration `20261212_163000`) | `f26b819` |
| SEO: share cards with each page's own photo, home canonical, own Our Roots description, CMS photos resized per screen, descriptive alt text for the 44 library photos (data migration `20261212_180000`) | see `git log` |

### The admin-save bug

`NEXT_PUBLIC_SITE_URL` in Vercel is stored as `https://www.farefarms.com\n`, with a trailing newline. Payload adds `serverURL` to its CSRF allowlist untrimmed. Saves send an `Origin` header that never matched, so Payload ignored the login cookie and refused every save. Page loads send no `Origin` header, which is why the admin still opened.

The live user record was checked first and was fine: one user, `farefarmscanada@gmail.com`, `roles: ["admin"]`. The site URL is now trimmed in `normalizeSiteUrl` (`src/lib/site.ts`), used by both Payload and the frontend, with tests in `src/lib/site.test.ts`. After deploying, a test save on the Admin user succeeded and was reverted.

## Accounts and permissions

- **Admin:** `farefarmscanada@gmail.com`.
- **Kor, Editor:** `afrovanconnect@gmail.com`. The first password is set in the CMS by Adebisi and shared privately; Kor changes it under **Account**.

Editors can write, edit and publish content and manage Media. They can't approve their own articles, manage users, or change Site settings, Page content or Marketplace settings. Article publishing needs a named contributor and reviewer, reviewer approval and at least one source; only a Reviewer or Admin can set *Approved*.

Kor's own guide: [FARE Farms website: Kor's guide to managing content](https://claude.ai/artifact/AewBrDgiaLMmpWoeDQs848). Draft history articles for review: [Black farmers in BC and Canada](https://claude.ai/artifact/C52aZ1Dn2Z3C9E6a7Qx4bR).

## Photos

Media has 49 items: the 44-photo FF Photos library (HEIC files were converted to JPG) plus Kor's five photos (IDs 45–49). Kor's photos were resized to at most 2400px with location data removed. Each has alt text, credit "FARE Farms" and a caption. *Verified project photograph* is left unticked until permission to publish is confirmed.

| Page content field | Media IDs |
| --- | --- |
| Our Roots gallery (first photo is the page's featured photo) | 1, 34, 42, 45, 46, 47, 48, 49 |
| Land and Gardens gallery | 15, 14, 12, 11, 37, 32 |
| Food and Culture gallery | 46, 38, 36, 13, 35, 9 |
| Events gallery | 1, 3, 5, 8, 25, 43 |
| Get Involved featured image | 45 |
| Home page hero (Home page global) | 42 |

**Menu photos.** Each link's photo is the one chosen in Page content → Menu photos. Otherwise it is the page's first gallery photo (Get Involved: its featured image); Home, Learn and Marketplace fall back to the home hero. See `src/lib/menuPhotos.ts`.

Kor's `FF2020video.mp4` was left out: galleries are image-only and there is no video section. To share a video, link it from an article's **Video URL** field.

## SEO

Lighthouse (PageSpeed Insights, mobile, 12 December, before the SEO changes) scored SEO 100, Accessibility 100 and Best Practices 100 on the home page and Our Roots. Performance was 95 on the home page and 73 on Our Roots, where full-size photos made the main image take 8.6 s.

- Every page sets its title, description, canonical address and a share card (`src/lib/seo.ts`). The share image is the page's own photo where it has one, otherwise `public/og-default.jpg`.
- CMS photos go through Next.js image optimization (`src/lib/media.ts`, `Photo` in `src/components/ui.tsx`), so each screen downloads a right-sized copy.
- The sitemap lists the 11 main pages; articles, crops, recipes, stories and events join it automatically once published.

## Open items

- **Menu photo choices:** after `f26b819` is deployed, set Learn, Events and Marketplace in Page content → Menu photos so every link shows a different photo.
- **Vercel env value:** remove the trailing newline from `NEXT_PUBLIC_SITE_URL` in the Vercel dashboard. The code copes with it, but the stored value is wrong. Don't pipe values with `echo` into `vercel env add`; that is how a newline gets in.
- **Auto-deploys:** connect the Vercel project to `Adebisivuga/farmportal` (Vercel → Settings → Git) if pushes to `main` should deploy.
- **Google Search Console:** the property `https://www.farefarms.com/` was added on 12 December under `farefarmscanada@gmail.com`, verified with `public/google1231b98d1343a91c.html`. Keep that file: removing it unverifies the site. The sitemap to submit is `https://www.farefarms.com/sitemap.xml`. A Domain property (DNS TXT record in Cloudflare) would also cover the bare domain once it resolves.
- **Content:** the Learn library, crops, recipes, stories and events are empty. Publishing Kor's reviewed history articles and grower profiles is the biggest SEO gain left.
- **Reviewer:** decide whether Kor also gets the Reviewer role or someone else approves articles.
- **Clean-up:** delete the temporary `handoff-photos` branch on GitHub (it only held Kor's photos for upload). On Adebisi's Mac, `farmportal-live/.handoff-tmp/` and `Downloads/FARE handoff web photos/` hold working copies and can be deleted.

## DNS follow-up (do not change DNS from this repository)

`www.farefarms.com` resolves through Cloudflare and returns HTTP 200. The bare domain `farefarms.com` has no DNS record at all, checked against Cloudflare and Google. Adebisi should give the Cloudflare agent this prompt:

> Please inspect the Cloudflare DNS zone for `farefarms.com`. `www.farefarms.com` works and returns HTTP 200. A prior check reported an apex A record pointing to `198.18.233.36` with HTTPS returning an empty reply; a current check finds no A, AAAA, or CNAME answer for the apex and HTTPS fails DNS resolution. Please determine the current apex configuration, make `farefarms.com` load the same site as `www.farefarms.com` (preferably redirecting the apex to `https://www.farefarms.com`), and verify the DNS response, HTTPS response, and final redirect. Report the records or redirect rule changed and the verification results.
