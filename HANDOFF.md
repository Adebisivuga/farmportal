# FARE Farms handoff

## Site and deployment

FARE Farms is an Afro-Indigenous-centred agricultural heritage and land stewardship site for Afro Van Connect and FARE Farms.

- Production: https://www.farefarms.com
- Preview alias: https://farmportal-eta.vercel.app
- Admin: https://www.farefarms.com/admin
- Stack: Next.js 16, Payload CMS 3.82, Postgres, and Vercel Blob
- Repository: https://github.com/Adebisivuga/farmportal

The FF2020 branding is already live and was not changed in this work. The current production deployment remains the previous release. Local gallery-rendering changes and a Page Content migration have not been pushed or deployed.

## Accounts and permissions

- Admin username: `farefarmscanada@gmail.com` (existing account)
- Kor's planned Editor username: `afrovanconnect@gmail.com` (account not yet created)

No passwords are stored here. To create Kor's account, sign in as Admin, open **Users**, create Kor with `afrovanconnect@gmail.com`, assign **Editor**, and set the initial password directly in the CMS. Share credentials securely outside this repository.

The code configures Editors to manage media and editorial/educational content. Editors must not manage users, roles/access control, Site settings, or Page content. Admin-only save behavior and the live user's actual role/JWT still need verification; do not treat the permissions issue as fixed yet.

## Photos and galleries

The live Media API currently has 44 items. The live Page Content global has 0 Roots, 0 Land and Gardens, 0 Food and Culture, and 4 Events photos. The home hero already uses `IMG_4568.jpg`. No older Roots entries are attached to the Roots gallery now; use three suitable existing community/garden Media items, retaining the existing Events gallery, then add Kor's five new photos so Roots has eight.

1. In `/admin`, open **Media** and upload JPG/PNG files. Add accurate alt text and photo credit.
2. Open **Page content** and add the three existing community/garden images followed by `IMG_5379.JPG`, `IMG_4577.jpg`, `IMG_0803.jpg`, `IMG_0800.jpg`, and `IMG_0798.jpg` to **Our Roots gallery**.
3. Add suitable existing garden photos to **Land and Gardens gallery** and food/culture photos to **Food and Culture gallery**. Keep the four existing **Events gallery** photos.
4. Save and check the corresponding public pages. The local code now renders the Land, Food, and Events galleries. It also adds a Get Involved featured-image field; that field requires the pending migration/deployment before it is available in production.

Kor's `FF2020video.mp4` is not uploaded or placed. The current galleries are image-only and there is no video section; do not add the MP4 to a photo gallery. HEIC/HEIF originals must be converted to JPG before upload.

## Publishing an article

In `/admin`, open **Knowledge**, choose **Resources** for an article, or the appropriate collection for crops, recipes, stories, or stewardship guides. Complete required content, source, consent, attribution, and review fields. Save as a draft while work is in progress; publish only when the required review and consent checks are complete.

## Branding

The FF2020 emblem replaces the former sprout mark. The emblem and existing FARE Farms wordmark are live in the header/footer; the full logo, favicon, and app icons are also part of the deployed branding. Do not redo or replace this work.

## Verification and remaining work

- `pnpm typecheck` passed.
- `pnpm build` compiled and exited successfully, but logged Payload database connection refusals during data-backed page generation. No local Postgres database was available, and no local database writes were attempted.
- The local dev server started and served the FF2020 static image; page data could not be verified against a local database.
- No photos were uploaded, no Editor account was created, the Admin role/JWT/save was not verified, and no production deployment was made.
- The Vercel production environment lists `BLOB_READ_WRITE_TOKEN`, `PAYLOAD_SECRET`, `POSTGRES_URL`, and `DATABASE_URL`; values are intentionally not documented.
- Do not deploy the local changes until the photos and CMS save behavior have been verified.

## DNS follow-up (do not change DNS from this repository)

`www.farefarms.com` currently resolves through Cloudflare and returns HTTP 200. A previous report said the apex had an A record at `198.18.233.36` and HTTPS returned an empty reply. A current query against Cloudflare/1.1.1.1 returned no apex A, AAAA, or CNAME answer, and HTTPS failed at DNS resolution. The Cloudflare agent should inspect the live zone and confirm the actual state.

Ready-to-paste Cloudflare-agent prompt:

> Please inspect the Cloudflare DNS zone for `farefarms.com`. `www.farefarms.com` works and returns HTTP 200. A prior check reported an apex A record pointing to `198.18.233.36` with HTTPS returning an empty reply; a current check finds no A, AAAA, or CNAME answer for the apex and HTTPS fails DNS resolution. Please determine the current apex configuration, make `farefarms.com` load the same site as `www.farefarms.com` (preferably redirecting the apex to `https://www.farefarms.com`), and verify the DNS response, HTTPS response, and final redirect. Report the records or redirect rule changed and the verification results.
