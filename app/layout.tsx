import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "./globals.css";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import { Navigation, Intro } from "@/components/navigation";
import { NightSky } from "@/components/night-sky";
import { Butterflies } from "@/components/butterflies";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: profile.name, template: "%s · " + profile.name },
  description: profile.description,
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    title: profile.name,
    description: profile.description,
    siteName: profile.name,
    url: siteUrl,
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Intro />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:z-[200] focus:bg-paper focus:p-3"
        >
          Skip to content
        </a>
        <div className="site">
          <Navigation name={profile.name} />
          <NightSky />
          <main id="content">{children}</main>
        </div>
        <Butterflies />
      </body>
    </html>
  );
}
