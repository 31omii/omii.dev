import { profile } from "@/data/profile";
import { Back } from "@/components/back";
import Link from "next/link";
import { notFound } from "next/navigation";
import { meta } from "@/lib/site";
const { projects } = profile;
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    p = projects.find((p) => p.slug === slug);
  if (p) return meta(p.name, p.description, "/projects/" + slug);
}
export default async function Detail({ params }: Props) {
  const { slug } = await params,
    index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const p = projects[index],
    prev = projects[index - 1],
    next = projects[index + 1];
  return (
    <article className="flex flex-col py-8">
      <Back />
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <h1 className="text-4xl text-black">{p.name}</h1>
        <span
          className={
            "rounded-sm border px-1.5 py-0.5 text-[10px] " +
            (["done", "live"].includes(p.status)
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-zinc-300 text-zinc-600")
          }
        >
          {p.status}
        </span>
      </div>
      <p className="mb-8 max-w-2xl text-base leading-relaxed text-zinc-600">
        {p.description}
      </p>
      <dl className="mb-8 grid max-w-2xl gap-x-6 gap-y-3 border-y border-zinc-200 py-4 text-sm sm:grid-cols-2">
        {[
          ["type", p.type],
          ["for", p.audience],
        ].map(([label, value]) => (
          <div key={label} className="flex min-w-0 gap-3">
            <dt className="w-16 shrink-0 text-zinc-400">{label}</dt>
            <dd className="text-zinc-600">{value}</dd>
          </div>
        ))}
      </dl>
      <section className="mb-8">
        <h2 className="mb-3 text-lg text-black">what it does</h2>
        <ul className="space-y-2 text-sm text-zinc-600">
          {p.features.map((f) => (
            <li key={f} className="flex gap-2">
              <span aria-hidden>—</span>
              {f}
            </li>
          ))}
        </ul>
      </section>
      {p.stack.length > 0 && (
        <details className="group mb-8 max-w-2xl border-y border-zinc-200 py-3">
          <summary className="list-none text-sm text-zinc-600 transition-colors hover:text-zinc-950">
            <span className="mr-2 inline-block transition-transform group-open:rotate-90">
              ›
            </span>
            technical details
          </summary>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li
                key={s}
                className="rounded-sm border border-zinc-200 px-2 py-1 text-xs text-zinc-600"
              >
                {s}
              </li>
            ))}
          </ul>
        </details>
      )}
      {(p.live || p.source) && (
        <div className="flex flex-wrap gap-4 text-sm">
          {[
            ["visit live", p.live],
            ["view source", p.source],
          ].map(
            ([label, url]) =>
              url && (
                <a
                  key={label}
                  className="flex items-center gap-1 text-zinc-700 hover:text-zinc-950"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                  <svg width="13" height="13" aria-hidden>
                    <path
                      d="M3 10L10 3M3 3H10V10"
                      fill="none"
                      stroke="currentColor"
                    />
                  </svg>
                </a>
              ),
          )}
        </div>
      )}
      <nav
        aria-label="Other projects"
        className="mt-12 flex max-w-2xl justify-between border-t border-zinc-200 pt-5 text-xs text-zinc-500"
      >
        {prev && (
          <Link
            rel="prev"
            className="hover:text-zinc-950"
            href={"/projects/" + prev.slug}
          >
            ← {prev.name}
          </Link>
        )}
        {next && (
          <Link
            rel="next"
            className="ml-auto hover:text-zinc-950"
            href={"/projects/" + next.slug}
          >
            {next.name} →
          </Link>
        )}
      </nav>
    </article>
  );
}
