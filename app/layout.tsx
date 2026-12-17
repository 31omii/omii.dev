import type { Metadata } from "next";
import "allo-font/friendly";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./globals.css";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import { Navigation } from "@/components/navigation";
import { Botanical } from "@/components/botanical";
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `let theme=matchMedia("(prefers-color-scheme:light)").matches?"light":"dark";try{const saved=localStorage.getItem("omii:theme");if(saved==="light"||saved==="dark")theme=saved}catch{}document.documentElement.dataset.theme=theme`,
          }}
        />
      </head>
      <body className="antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:z-[200] focus:bg-paper focus:p-3"
        >
          Skip to content
        </a>
        <div className="site">
          <Navigation name={profile.name} />
          <Botanical />
          <main id="content">{children}</main>
        </div>
        <Butterflies />
      </body>
    </html>
  );
}
