import { PageArt } from "@/components/page-art";
import { posts, pretty } from "@/lib/posts";
import Link from "next/link";
import { meta } from "@/lib/site";
export const metadata = meta(
  "Blogs",
  "Notes on how I build things, starting with my terminal coding agent.",
  "/blog",
);
export default function Blog() {
  return (
    <div className="index-page">
      <PageArt page="blogs" />
      <h1 className="index-title" data-perch="blog">
        Blogs
      </h1>

      {posts().map((p) => (
        <article className="index-row post" key={p.slug}>
          <time dateTime={p.date}>{pretty(p.date)}</time>
          <div>
            <h2>
              <Link href={"/blog/" + p.slug}>{p.title}</Link>
            </h2>
            <p>{p.description}</p>
          </div>
          <span className="index-arrow" aria-hidden>
            ↗
          </span>
        </article>
      ))}
    </div>
  );
}
