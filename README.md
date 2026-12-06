# Your Studio

Home base for the studio’s AI images, video, art, and music. People can watch, look, and listen here without a social account. The public name is a placeholder until the new brand is chosen.

The site is a Next.js app. It deploys on Vercel. Gallery, music, client, and service content lives in JSON files, so a new piece is a file plus one list entry.

## Change the name, tagline, and logo

Edit **one file**: [`content/site.config.json`](content/site.config.json).

| Field | Where it shows |
| --- | --- |
| `brandName` | Hero, browser tab, social title, music credit |
| `logoText` | Header and footer mark. Use the same words as `brandName`, or a shorter mark. If this is blank, the header uses `brandName`. |
| `tagline` | Line under the name, the meta description, and the Open Graph / Twitter description |
| `kicker` | Small label above the name |
| `sections` | Nav labels, section titles, and the short line under each title |
| `legalName` | Footer copyright line only |
| `domain` | Canonical URL, Open Graph URL, and sitemap. No `https://` and no path. |
| `contactEmail` | Optional. Leave `""` to hide it. A real address is shown under the form as a mailto link. |

The legal entity is not used as the public brand. It is rendered only in the footer copyright line, from `legalName`.

Right now:

- `brandName` and `logoText` are `Your Studio`
- `legalName` is `McDonald Enterprise LLC`
- `domain` is `mcdonald-enterprise.com`

When the public name is decided, change `brandName` and `logoText`. The header, hero, tab title, and share cards all read those fields. There is no second copy of the name in the page components.

The hero and the header display the name in uppercase. That styling is `text-transform: uppercase` on `.logo` and `.hero h1` in [`app/globals.css`](app/globals.css). Remove it if the final name should keep its own capitals.

The share image is generated from the same config (`app/opengraph-image.tsx`). A new name shows up the next time the site is built.

If the domain changes later, update `domain` and repeat the Vercel and DNS steps below for the new name.

Button labels “View the work” and “Start a project” are in [`components/Hero.tsx`](components/Hero.tsx).

## Run it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

That is the production build Vercel runs.

## Add a video

1. Put an `.mp4` or `.webm` in `public/media/video/`. A poster image can go in `public/media/posters/`.
2. Add an object to [`content/videos.json`](content/videos.json). Order in the file is the order on the page.

A file on this site:

```json
{
  "id": "new-piece",
  "title": "Title",
  "caption": "One line about it.",
  "orientation": "portrait",
  "kind": "file",
  "src": "/media/video/new-piece.mp4",
  "poster": "/media/posters/new-piece.png",
  "placeholder": false
}
```

`orientation` is `"portrait"` (9:16) or `"landscape"` (16:9).

A video file hosted somewhere else (direct file URL, not a watch page):

```json
{
  "id": "hosted-cut",
  "title": "Hosted cut",
  "caption": "Plays from the host URL.",
  "orientation": "landscape",
  "kind": "file",
  "src": "https://cdn.example.com/hosted-cut.mp4",
  "placeholder": false
}
```

A YouTube or Vimeo page. Paste the normal watch link. The player converts it.

```json
{
  "id": "youtube-cut",
  "title": "YouTube cut",
  "caption": "Embedded from YouTube.",
  "orientation": "landscape",
  "kind": "embed",
  "src": "https://www.youtube.com/watch?v=VIDEO_ID",
  "placeholder": false
}
```

Vimeo looks like `https://vimeo.com/123456789`. `kind` must be `"embed"` for YouTube and Vimeo. Other sites are not loaded in a frame. For those, use `kind: "file"` and a direct `https` video file.

`placeholder: true` shows a Placeholder chip. Omit it, or set it to `false`, for finished work.

Paths must start with `/` or `https://`.

## Add an image

1. Put the image in `public/media/art/`.
2. Add an object to [`content/gallery.json`](content/gallery.json).

```json
{
  "id": "cover-01",
  "title": "Cover study",
  "alt": "Describe the picture for someone who cannot see it.",
  "src": "https://cdn.example.com/cover-01.jpg",
  "width": 1200,
  "height": 1500,
  "placeholder": false
}
```

`src` can be a local path such as `"/media/art/cover-01.jpg"`. `width` and `height` are the pixel size of the file. They keep the masonry grid from jumping. `alt` is required.

Clicking a picture opens it in a lightbox. Arrow keys move through the set.

## Add a track

1. Put an `.mp3`, `.m4a`, `.wav`, or `.ogg` in `public/media/audio/`.
2. Add an object to [`content/tracks.json`](content/tracks.json).

```json
{
  "id": "track-04",
  "title": "Song title",
  "src": "/media/audio/track-04.mp3",
  "placeholder": false
}
```

`src` can also be an `https` URL of the audio file. The artist line on the player is `brandName` from `site.config.json`.

The tracks shipped with the repo are short generated tones, not songs. Replace them.

## Add client work

Add an object to [`content/clients.json`](content/clients.json). The home page lists it, and a page is created at `/work/` plus the `slug`.

```json
{
  "slug": "client-name",
  "name": "Client Name",
  "placeholder": true,
  "summary": "[Placeholder] One or two sentences on what this project was.",
  "role": "[Placeholder] What the studio made.",
  "year": "[Placeholder]",
  "url": "",
  "services": ["[Placeholder] Service used on this job"],
  "challenge": "[Placeholder] What the client needed.",
  "approach": "[Placeholder] How the studio approached the work.",
  "outcome": "[Placeholder] What shipped, and what changed for the client."
}
```

`slug` is the URL: lowercase letters, numbers, and hyphens. `karate-ways` is the first real client. The sentences on that card are still placeholders.

Keep `[Placeholder]` on any line you have not written yet. While `placeholder` is `true`, or any field still contains `[Placeholder]`, the case study shows a banner that the notes are not final. Set `placeholder` to `false` and replace those lines when the real notes exist.

`url` is optional. Leave `""` until there is a real `https://` link. The page will show it as “Client site”.

## Change services and prices

Edit [`content/services.json`](content/services.json). Each object is one card.

```json
{
  "id": "ai-music-videos",
  "name": "AI music videos",
  "summary": "A video built around a song.",
  "price": "$TBD",
  "priceNote": "Placeholder price"
}
```

The price on the page is the `price` string, exactly as written. Every service ships as `"$TBD"`. That is a placeholder, not a quote. Do not put a guessed number in this file. When a real price exists, replace `$TBD` with that price and rewrite `priceNote`. A price that contains `TBD` also shows a “Placeholder price” chip.

The contact form’s “What do you need” menu is built from these names, plus “Something else”.

## Contact form

The form posts to `/api/contact` ([`app/api/contact/route.ts`](app/api/contact/route.ts)). On Vercel that file is a serverless function. There is no separate server to run, and the site should not be switched to a static export (`output: "export"` would remove the form).

Mail is sent with [Web3Forms](https://web3forms.com). The access key is an environment variable, not a file in git.

1. Open [web3forms.com](https://web3forms.com) and enter the Google Workspace address that should receive inquiries.
2. Confirm that email and copy the access key.
3. Do not change DNS, MX, or TXT records for this. Web3Forms only emails that inbox.

Locally, copy the example env file and paste the key:

```bash
cp .env.example .env.local
```

`.env.local`:

```
WEB3FORMS_ACCESS_KEY=your-key-here
```

Restart `npm run dev`, send a test from the contact section, and check the inbox.

On Vercel: Project → Settings → Environment Variables → add `WEB3FORMS_ACCESS_KEY` for Production → Redeploy. A new variable does not apply to a deployment that already finished.

Until the key is set, the form answers: “The form is not switched on yet. Please try again later.” It does not pretend to send.

`contactEmail` in `site.config.json` is separate. It only shows a mailto link. It does not deliver the form.

## Deploy on Vercel

1. Sign in at [vercel.com](https://vercel.com) and import the GitHub repo `McDonaldEnterprise/creative-studio`.
2. Framework preset: Next.js. Leave the build command as `next build` (or the default). Do not set an output directory, and do not turn on static export.
3. Add `WEB3FORMS_ACCESS_KEY` if the form should work on the first production deploy.
4. Deploy. Vercel gives the project a `*.vercel.app` address. The custom domain is the next section.

Pushes to the default branch redeploy production.

## Connect mcdonald-enterprise.com

The domain is registered through Google Workspace and managed in Squarespace Domains. DNS stays at Squarespace. Do not switch the domain to Vercel’s nameservers. A nameserver change would move every record, including Google Workspace mail.

Vercel’s current custom-domain docs (Adding & Configuring a Custom Domain, and Managing DNS Records) say:

- The apex, `mcdonald-enterprise.com`, uses an **A** record.
- `www` uses a **CNAME** record.
- The IP address and the CNAME target are **specific to this project**. After the domain is added, copy them from the project’s Settings → Domains screen. Do not reuse an address from another project, and do not copy `76.76.21.21` or `cname.vercel-dns.com` from an older guide. Those are not the current per-project values.

### In Vercel

1. Open the project → **Settings** → **Domains** → **Add Existing**.
2. Enter `mcdonald-enterprise.com`.
3. When Vercel offers `www.mcdonald-enterprise.com`, add it too.
4. Set **www** to redirect to `mcdonald-enterprise.com`. The site’s canonical URL, Open Graph URL, and sitemap use the apex from `domain` in `content/site.config.json`. Vercel may suggest the opposite redirect (apex → www). Choose the apex as the address people land on so it matches that config. If you later want `www` to be the public address, set `domain` to `www.mcdonald-enterprise.com` and flip the redirect.
5. On that same Domains screen, copy the two values Vercel shows for this project:
   - an **A** record: an IPv4 address (four numbers)
   - a **CNAME** record: a hostname for `www`, shaped like `abcd1234.vercel-dns-017.com`

Leave this tab open while you edit DNS.

### In Squarespace Domains

These labels match Squarespace’s domain DNS screen (Domains → the domain → DNS → DNS Settings → Custom records).

1. Open the Squarespace **domains dashboard**.
2. Click **mcdonald-enterprise.com**.
3. Click **DNS**, then **DNS Settings**.
4. Scroll to **Custom records**.
5. Click **Add record**. Squarespace may ask for the account password or a two-factor code.
6. Add the apex record:
   - Type: **A**
   - Name / Host: `@`
   - IP Address: the IPv4 address copied from Vercel
7. Add the www record:
   - Type: **CNAME**
   - Name / Host: `www`
   - Data: the hostname copied from Vercel, with no `https://` and no path

Squarespace does not allow a CNAME on `@`. The apex stays an A record.

### Leave Google Workspace mail alone

Do not edit, delete, or replace any **MX** record.

Do not edit, delete, or replace any **TXT** record. That includes SPF, DKIM, and domain verification. Google Workspace uses them.

Do not change records on other hosts, such as a DKIM name. Only the website records below are in play.

Do not change the nameservers.

Skip Squarespace’s Vercel DNS preset. Add the two records by hand so the mail records stay as they are.

If the apex already has **A** or **AAAA** records for a Squarespace site or a parking page, remove those website records so `@` has a single A record: the one from Vercel. If `www` already has a CNAME, replace that one record with Vercel’s hostname. Vercel does not serve the site over IPv6; an old **AAAA** record on `@` or `www` that points somewhere else should be removed, or the domain can show Invalid Configuration. That AAAA record is a website record, not mail.

### Check

DNS can take a while. In the project’s Domains screen, wait until both names show a valid configuration and HTTPS is issued.

From a terminal:

```bash
dig A mcdonald-enterprise.com +short
dig CNAME www.mcdonald-enterprise.com +short
dig MX mcdonald-enterprise.com +short
```

The A answer should be Vercel’s address. The CNAME answer should be Vercel’s hostname. The MX answer should be the same Google Workspace servers as before this change.

## Placeholder media

The pictures, videos, and tones are generated frames (cyan grid, corner brackets, condensed type). They are not stock photos and they are not finished work. Those files, plus the two font files, are kept as text in `scripts/blobs/` and written into place by `node scripts/unpack.mjs`. `npm run dev` and `npm run build` do that when a file is missing, including on Vercel. `npm run placeholders` rebuilds the pictures, videos, and tones with ffmpeg. You do not need to run it unless you want a fresh set. A later `npm run dev` will not overwrite files that are already there.

## Fonts

Anton (SIL Open Font License) and JetBrains Mono (Apache License 2.0) are in `fonts/`. See `fonts/NOTICE.txt`. The pages and the share image both use them.
