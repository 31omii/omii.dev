import { posts, pretty } from "@/lib/posts";
import Link from "next/link";
import { meta } from "@/lib/site";
export const metadata = meta(
  "blog",
  "Notes on how I build things, starting with my terminal coding agent.",
  "/blog",
);
export default function Blog() {
  return (
    <div className="flex flex-col py-12">
      <h1 className="mb-8 text-2xl font-medium">blog</h1>
      <div className="flex flex-col gap-6">
        {posts().map((p) => (
          <article
            key={p.slug}
            className="group relative -mx-3 flex flex-col gap-1 rounded-md border border-transparent p-3 transition-colors duration-200 focus-within:border-zinc-300 hover:border-zinc-200 hover:bg-zinc-50"
          >
            <time
              dateTime={p.date}
              className="text-xs text-zinc-500 transition-colors duration-200 group-hover:text-zinc-600"
            >
              {pretty(p.date)}
            </time>
            <h2>
              <Link
                href={"/blog/" + p.slug}
                className="text-zinc-700 before:absolute before:inset-0 group-hover:text-zinc-950"
              >
                {p.title}
              </Link>
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-zinc-600">
              {p.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
