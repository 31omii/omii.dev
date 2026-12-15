import { profile } from "@/data/profile";
export const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:3000")
).replace(/\/+$/, "");
export function meta(
  title: string,
  description: string,
  path: string,
  article = false,
) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      siteName: profile.name,
      url: path,
      type: article ? ("article" as const) : ("website" as const),
    },
  };
}
