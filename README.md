# Chidexami × Xami — artist site

An artist portfolio for twin gospel creators Chidexami (Chidera Onyemaechi) and
Xami, with a real music player: catalogue, releases, short films, likes, booking
and an admin studio where the twins can publish new music themselves.

Built with **React (Next.js 16 App Router) + Tailwind CSS + Node API routes +
MongoDB (Mongoose)** — the MERN stack in a single deployable app.

---

## What's inside

| Area | Detail |
| --- | --- |
| Public site | `/` home, `/music`, `/music/[slug]`, `/videos`, `/liked`, `/about`, `/events`, `/contact` |
| Player | Persistent bottom player, queue panel with reordering, shuffle, repeat (off/all/one), seek, volume, media-session (lock screen) support |
| Library | Hearts on every track and in the player; liked songs saved in the browser at `/liked` |
| Catalogue | Instant search on `/music` by title, album, genre or year |
| Admin | `/admin` — sign in, add/edit/delete tracks, events and videos, edit bio/contact/socials |
| Uploads | Audio + images, magic-byte validated, Cloudinary in production (local disk in dev) |
| Data | MongoDB via Mongoose; falls back to the starter catalogue when no DB is configured |

## The catalogue is deliberately short

Only the released music is listed — nothing invented, no padding:

| Release | Credit | Date | Length | Genre | Rights |
| --- | --- | --- | --- | --- | --- |
| **My Desire** | Chidexami | 3 Oct 2025 | 3:39 | Christian / Worship | ℗ 2025 Quantum Sounds |
| **Good God (feat. Xami)** | Chidexami × Xami | 26 Nov 2026 | 2:40 | Afrobeats / Gospel | ℗ 2026 Xami |

Both currently stream Apple Music's 30-second preview. Swap `audio` for a file in
`public/audio` (or upload in `/admin → Tracks`) and the player streams the full
song; the UI labels previews automatically.

## Run it

```bash
npm install
Copy-Item .env.example .env.local   # macOS/Linux: cp
npm run dev
```

Open <http://localhost:3000>. It works immediately in **demo mode**, using the
starter catalogue and cover art in `public/covers`.

### Demo admin login

`.env.local` currently has:

```
ADMIN_EMAIL="admin@twins.test"
ADMIN_PASSWORD="studio1234"
```

Change both before deploying. The admin panel opens at `/admin`.

## Connect MongoDB (so the twins can edit)

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Copy the connection string into `.env.local`:

```env
MONGODB_URI="mongodb+srv://user:pass@cluster.mongodb.net/chidexami?retryWrites=true&w=majority"
```

3. Restart `npm run dev`, sign in at `/admin`, and press **Import starter
   catalogue** once. The two releases, site bio and settings are copied into the
   database and become editable.

Without `MONGODB_URI` the site keeps working read-only from `lib/seed.ts`.

## Uploads

In development, uploads are written to `public/uploads` and work with no setup.

In production (Vercel's filesystem is read-only) set:

```env
CLOUDINARY_URL="cloudinary://API_KEY:API_SECRET@CLOUD_NAME"
```

or the three `CLOUDINARY_*` values. The upload route validates file type by magic
bytes, caps images at 6 MB and audio at 30 MB, and returns a permanent URL.

## Deploy

**Vercel** hosts the app, **MongoDB Atlas** stores the content, **Cloudinary**
stores admin uploads.

1. Push the folder to its own GitHub repo.
2. In Vercel: **Add New → Project**, import the repo, framework preset
   **Next.js**, no build settings needed.
3. Add environment variables (Production *and* Preview): `MONGODB_URI`,
   `ADMIN_EMAIL`, `ADMIN_PASSWORD` (or `ADMIN_PASSWORD_HASH`), `AUTH_SECRET`,
   `CLOUDINARY_URL`, `NEXT_PUBLIC_SITE_URL`.
4. Deploy, then open `/admin`, sign in, press **Import starter catalogue**.
5. **Settings → Domains** to attach a custom domain. Confirm
   `NEXT_PUBLIC_SITE_URL` matches it, then redeploy so share previews are right.

### Troubleshooting

- **`querySrv ECONNREFUSED` locally, works in production** — some VPNs/DNS agents
  point the OS resolver at `127.0.0.1`. Set `MONGODB_DNS_SERVERS="8.8.8.8,1.1.1.1"`
  in `.env.local` (never in Vercel).
- **Uploads fail in production** — `CLOUDINARY_URL` is missing on Vercel.

## Replacing the placeholders

| Where | What |
| --- | --- |
| `/admin → Settings` | Booking email, phone, WhatsApp, socials, bio, press note — the booking form stays hidden until an email is set |
| `/admin → Tracks` | Swap the two Apple Music previews for the masters |
| `/admin → Videos` | Paste YouTube links — they play inline on `/videos` |
| `/admin → Events` | Add upcoming dates; the home page and `/events` update |

No press photos exist yet, so the site uses the release artwork rather than a
stand-in portrait. Drop real photography into `public/photos` and point the hero
or `/about` at it when it arrives.

## Notes

- Cover art in `public/covers` is the artists' own release artwork.
- No analytics, cookies or tracking by default.
- The booking form opens the visitor's email app (`mailto:`) — no backend needed,
  no messages stored.
