# FARE Farms CMS Handoff

## Site and deployment

FARE Farms is an Afro-Indigenous-centred agricultural heritage and land stewardship website for Afro Van Connect and FARE Farms.

- Production: https://www.farefarms.com
- Preview: https://farmportal-eta.vercel.app
- Stack: Next.js 16, Payload CMS 3.82, Postgres, and Vercel Blob
- Repository: https://github.com/Adebisivuga/farmportal.git

The bare domain `farefarms.com` currently does not load. This requires a DNS change on the domain owner's side. `www.farefarms.com` works.

## Admin and editor logins

- Admin username: `farefarmscanada@gmail.com`
- Editor username: `afrovanconnect@gmail.com`

Passwords are intentionally not documented here.

## Editor role

The `editor` role may upload media and create, edit, and publish articles and educational content.

The editor role cannot:

- change Site settings or Page content
- change users or assign roles
- change access control
- change marketplace settings

The Admin account is the only account that can manage users and site settings.

### Creating Kor's account

1. Sign in to the Admin account at `/admin`.
2. Open **Users**.
3. Create a user with the name for Kor and username `afrovanconnect@gmail.com`.
4. Assign the **Editor** role.
5. Save the account and send the account login details securely, outside this repository and outside this document.

## Adding photos to the Our Roots gallery

1. In `/admin`, open **Media**.
2. Upload one JPG or PNG at a time.
3. Fill in alt text and an accurate credit for every photo.
4. Open **Page content**.
5. Open **Our Roots gallery**.
6. Add the 3 existing photos first, in their current order.
7. Add the 5 new photos after them.
8. Save the Page content global and confirm `/our-roots` shows 8 photos.

The gallery currently supports images only.

`FF2020video.mp4` is retained outside the gallery for now because the gallery and the supplied CMS Page content schema do not support video items.

HEIC/HEIF source files must be converted to JPG before upload. Browsers do not consistently display HEIC files.

## Publishing an article

1. Sign in as the Editor or Admin.
2. Open **Knowledge** in the CMS.
3. Choose the appropriate collection: Resources, Crops, Topics, People, Stories, Recipes, Projects, or a Stewardship Guide.
4. Complete the content, media, consent, and review fields required by the collection.
5. Review the required review/source fields.
6. Publish or change the status as permitted by the collection workflow.

Editorial and cultural-review requirements remain active; the Editor role does not bypass publishing safeguards.

## Logos

The FF2020 emblem replaces the former sprout logo. The existing “FARE Farms.” wordmark remains beside the emblem in the header and footer. The header uses the black emblem; the dark footer uses the cream emblem.

The loading screen uses the full cream FF2020 logo. The favicon, browser icon, and Apple touch icon use the supplied FF2020 icon files.

## Deployment and large uploads

The Media collection uses direct browser uploads to Vercel Blob. The Vercel project must keep `BLOB_READ_WRITE_TOKEN`, `PAYLOAD_SECRET`, and a production Postgres URL such as `DATABASE_URL` or `POSTGRES_URL`.

The production build runs the Payload migration before `pnpm build`, so migration `20261210_183844` creates the Page content and gallery tables in Vercel Postgres.

The migration is idempotent, so it is safe to rerun if Vercel encounters a partially-created Page content schema.

The FF2020 emblem, full loading logo, and favicon set were deployed with the updated Next.js version, Page content gallery, and Vercel Blob client uploads. Production migration `20261210_183844` completed before the Next.js build.
