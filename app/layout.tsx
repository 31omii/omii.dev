import type { Metadata } from "next";
import "@fontsource/open-runde/latin-400.css";
import "@fontsource/open-runde/latin-500.css";
import "@fontsource/open-runde/latin-600.css";
import "@fontsource/open-runde/latin-700.css";
import "./globals.css";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import { Navigation, Intro } from "@/components/navigation";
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
          className="sr-only focus:not-sr-only focus:fixed focus:z-[200] focus:bg-white focus:p-3"
        >
          Skip to content
        </a>
        <div className="flex min-h-dvh px-6 sm:px-10 lg:justify-center">
          <div className="flex w-full min-w-0 max-w-3xl flex-col lg:w-[70%] xl:w-[55%]">
            <Navigation />
            <main id="content">{children}</main>
          </div>
        </div>
        <Butterflies />
      </body>
    </html>
  );
}
