import { profile } from "@/data/profile";
import { posts } from "@/lib/posts";
import { siteUrl } from "@/lib/site";
export default function sitemap() {
  return [
    ...[
      "/",
      "/blog",
      "/projects",
      "/sketches",
      ...profile.sketches.map((s) => "/sketches/" + s.id),
      ...profile.projects.map((p) => "/projects/" + p.slug),
    ].map((path) => ({ url: siteUrl + path })),
    ...posts().map((p) => ({
      url: siteUrl + "/blog/" + p.slug,
      lastModified: new Date(p.updatedAt || p.date),
    })),
  ];
}
