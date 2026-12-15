import type { EventItem, SiteInfo, Track, VideoItem } from "./types";

/**
 * Seed content — the site runs from this file until MongoDB is connected.
 * Every field here is editable in /admin once the database is live.
 *
 * Both singles stream Apple Music 30-second previews until the masters are
 * supplied. Swap `audio` for a file in /public/audio and the player streams
 * the full song instead; the UI labels previews automatically.
 */

const cover = (name: string) => `/covers/${name}.jpg`;

export const artist: SiteInfo = {
  name: "Chidexami × Xami",
  tagline: "Twin gospel creators · Nigeria",
  location: "Nigeria",
  label: "Independent",
  bookingEmail: "",
  phone: "",
  whatsapp: "",
  appleMusicUrl: "https://music.apple.com/us/album/good-god-feat-xami/6831334629",
  pressNote:
    "For interviews, artwork and the full press kit, write with your outlet and deadline. Bios and photos are available for Chidexami and Xami individually, or for the twins together.",
  socials: [
    {
      label: "Apple Music",
      href: "https://music.apple.com/us/album/good-god-feat-xami/6831334629",
    },
    {
      label: "Spotify",
      href: "https://open.spotify.com/artist/5tsuqqj4Iu2NtrHBMMIRh2",
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@chidexami",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/chidexami/",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@Officially_Chidexami",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/p/Onyemaechi-Chidera-61553390790510/",
    },
  ],
  bio: [
    "Chidexami and Xami are twin brothers and gospel creators from Nigeria. They built their audience together — short videos about church life, faith and the small compromises of everyday Christianity, shot plainly, paced like a sermon illustration, funny enough to share and sincere enough to sting.",
    "Chidexami (Chidera Onyemaechi) is the name most people met first. Xami is the other half of every frame: co-creator, vocalist and the second voice on the records. Their first release as a duo, Good God (feat. Xami), arrived on 26 November 2026 — the day after the twins' shared birthday.",
    "The catalogue is short on purpose. My Desire, a solo worship single, came out in October 2025 through Quantum Sounds; Good God made the act a pair a year later. The videos, the community around them and this site carry the rest — no filler, no invented history.",
  ],
};

const makeTrack = (t: Omit<Track, "id" | "published" | "sortOrder"> & { id?: string }): Track => ({
  id: t.id ?? t.slug,
  published: true,
  sortOrder: 0,
  ...t,
});

export const tracks: Track[] = [
  makeTrack({
    slug: "good-god",
    title: "Good God",
    album: "Good God (feat. Xami) — Single",
    credit: "Chidexami × Xami",
    label: "℗ 2026 Xami",
    cover: cover("good-god"),
    audio:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/da/ce/c6/dacec6fb-f6e9-ecc7-5e1a-be695bf91a0c/mzaf_4662316762324529974.plus.aac.p.m4a",
    durationMs: 160000,
    releaseDate: "2026-11-26",
    genre: "Afrobeats / Gospel",
    featured: true,
    appleUrl: "https://music.apple.com/us/album/good-god-feat-xami/6831334629",
  }),
  makeTrack({
    slug: "my-desire",
    title: "My Desire",
    album: "My Desire — Single",
    credit: "Chidexami",
    label: "℗ 2025 Quantum Sounds",
    cover: cover("my-desire"),
    audio:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ec/8c/a9/ec8ca9a7-b267-1861-cda9-ae4e3c1db3df/mzaf_814657098051955256.plus.aac.p.m4a",
    durationMs: 219480,
    releaseDate: "2025-10-03",
    genre: "Christian / Worship",
    appleUrl: "https://music.apple.com/us/album/my-desire/1843076586",
  }),
].map((t, i) => ({ ...t, sortOrder: i }));

export const events: EventItem[] = [];

export const videos: VideoItem[] = [
  {
    id: "god-fearing-friends",
    title: "Surround yourself with God-fearing friends",
    youtubeId: "RBCg35ArYf8",
    published: true,
    sortOrder: 0,
  },
  {
    id: "anger-issue",
    title: "Anger issue ña bad thing",
    youtubeId: "0NPk9DUZ63M",
    published: true,
    sortOrder: 1,
  },
  {
    id: "we-done-enter",
    title: "We done enter oo",
    youtubeId: "bX0SjeTi2Ig",
    published: true,
    sortOrder: 2,
  },
  {
    id: "pray-before-chop",
    title: "Try dey pray before you chop",
    youtubeId: "2bKysGXqllc",
    published: true,
    sortOrder: 3,
  },
  {
    id: "not-jesus",
    title: "I'm not Jesus",
    youtubeId: "Kx5Fx0hyXTA",
    published: true,
    sortOrder: 4,
  },
  {
    id: "out-soon",
    title: "Out very soon on all platforms",
    youtubeId: "5BO0hsNxtVg",
    published: true,
    sortOrder: 5,
  },
];
