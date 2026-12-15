import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { getSite, getTracks } from "@/lib/data";
import { formatYear } from "@/lib/format";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Chidexami and Xami — twin brothers, gospel creators and short-film storytellers from Nigeria.",
};

export default async function AboutPage() {
  const [site, tracks] = await Promise.all([getSite(), getTracks()]);
  const years = tracks.map((track) => formatYear(track.releaseDate)).filter(Boolean).sort();
  const firstYear = years[0] ?? "2025";
  const chronological = [...tracks].sort((a, b) => a.releaseDate.localeCompare(b.releaseDate));

  return (
    <>
      <section className="glow-sky border-b border-line">
        <div className="container-x py-14 md:py-20">
          <p className="eyebrow mb-4">About</p>
          <h1 className="display max-w-3xl text-[clamp(2.8rem,7vw,5rem)] text-cream">
            Two voices,
            <br />
            <span className="italic text-sky-soft">one frame.</span>
          </h1>
        </div>
      </section>

      <section className="container-x grid gap-12 py-14 md:grid-cols-[0.85fr_1.15fr] md:gap-16 md:py-20">
        <div>
          <div className="grid grid-cols-2 gap-3">
            {chronological.map((track) => (
              <div key={track.id} className="relative overflow-hidden rounded-[1.25rem] border border-line">
                <Image
                  src={track.cover}
                  alt={`${track.title} cover art`}
                  width={600}
                  height={600}
                  priority
                  className="h-auto w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                <p className="absolute bottom-2 left-3 right-3 text-[9px] uppercase tracking-[0.16em] text-cream/80">
                  {track.title}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-muted">
            The two singles, in the order they arrived — My Desire (2025) first, Good God (2026)
            after.
          </p>

          <dl className="mt-8 divide-y divide-line border-y border-line text-[13.5px]">
            <div className="flex items-center justify-between py-3">
              <dt className="text-muted">Based in</dt>
              <dd className="text-cream/85">{site.location}</dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-muted">Recording since</dt>
              <dd className="text-cream/85">{firstYear}</dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-muted">Label</dt>
              <dd className="text-cream/85">{site.label}</dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-muted">Releases</dt>
              <dd className="text-cream/85">{tracks.length}</dd>
            </div>
          </dl>
        </div>

        <div>
          <div className="space-y-5">
            {site.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-[14.5px] leading-[1.9] text-cream/80">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.25rem] border border-line p-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-sky-soft">Chidexami</p>
              <p className="mt-1 text-[10.5px] uppercase tracking-[0.14em] text-muted">
                Chidera Onyemaechi
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-cream/80">
                Records under the name Chidexami — My Desire (2025) solo, then Good God as a duo.
                Writes, sings and fronts most of the videos.
              </p>
            </div>
            <div className="rounded-[1.25rem] border border-line p-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-sky-soft">Xami</p>
              <p className="mt-1 text-[10.5px] uppercase tracking-[0.14em] text-muted">
                Twin brother · co-creator
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-cream/80">
                Featured on Good God and credited as the release&apos;s rights holder. In every
                video beside him — same birthday, same message, equal billing.
              </p>
            </div>
          </div>

          <div className="mt-8 card-surface rounded-[1.25rem] p-6">
            <p className="eyebrow mb-3">Press & media</p>
            <p className="text-[13.5px] leading-[1.7] text-muted">{site.pressNote}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-sky !py-2.5 !text-[12px]">
                Press enquiry
                <ArrowIcon size={13} />
              </Link>
              <a
                href={site.appleMusicUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost !py-2.5 !text-[12px]"
              >
                Apple Music page
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.25rem] border border-line p-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted">Ministry</p>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-cream/80">
                Worship nights, church services, conferences and youth events.
              </p>
            </div>
            <div className="rounded-[1.25rem] border border-line p-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted">Collaboration</p>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-cream/80">
                Features, songwriting, skits and short-form storytelling.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
