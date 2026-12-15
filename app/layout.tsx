import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { PlayerProvider } from "@/components/player/PlayerProvider";
import { PlayerBar } from "@/components/player/PlayerBar";
import { LikesProvider } from "@/components/LikesProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getSite } from "@/lib/data";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Chidexami × Xami — Twin Gospel Creators",
    template: "%s · Chidexami × Xami",
  },
  description:
    "Chidexami and Xami are twin gospel creators from Nigeria. Listen to Good God (feat. Xami) and My Desire, watch the videos, and enquire about bookings and features.",
  openGraph: {
    title: "Chidexami × Xami — Twin Gospel Creators",
    description:
      "Two singles, one duo. Faith-first videos and Afro-gospel records from twin brothers Chidexami and Xami.",
    type: "website",
    images: ["/covers/good-god.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chidexami × Xami — Twin Gospel Creators",
    images: ["/covers/good-god.jpg"],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();

  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <body className="min-h-screen antialiased">
        <PlayerProvider>
          <LikesProvider>
            <div className="flex min-h-screen flex-col">
              <SiteHeader />
              <main className="flex-1 pb-28">{children}</main>
              <SiteFooter site={site} />
            </div>
            <PlayerBar />
          </LikesProvider>
        </PlayerProvider>
      </body>
    </html>
  );
}
