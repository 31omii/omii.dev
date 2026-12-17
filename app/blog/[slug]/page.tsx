import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { notFound } from "next/navigation";
import { Back } from "@/components/back";
import { Feedback } from "@/components/feedback";
import Prompt from "@/content/reply.mdx";
import { posts, pretty } from "@/lib/posts";
import { profile } from "@/data/profile";
import { meta } from "@/lib/site";
import { useMDXComponents as articleComponents } from "@/mdx-components";
import Link from "next/link";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return posts().map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    p = posts().find((p) => p.slug === slug);
  if (p) return meta(p.title, p.description, "/blog/" + slug, true);
}
export default async function Article({ params }: Props) {
  const { slug } = await params,
    p = posts().find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <article className="reading flex flex-col">
      <Back blog />
      <h1 className="mb-4 wrap-break-word" data-perch="article">
        {p.title}
      </h1>
      <time dateTime={p.date} className="mb-1 font-mono text-pen">
        {pretty(p.date)}
      </time>
      <p className="mb-8 text-xs text-zinc-500">
        field note · by{" "}
        <Link
          className="text-zinc-600 transition-colors hover:text-pen"
          href="/"
        >
          {profile.name}
        </Link>
        {p.updatedAt && (
          <>
            {" "}
            · updated <time dateTime={p.updatedAt}>{pretty(p.updatedAt)}</time>
          </>
        )}
      </p>
      <div className="prose">
        <MDXRemote
          source={p.content}
          components={articleComponents()}
          options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
        />
      </div>
      <div className="mt-16 border-t border-zinc-200 pt-8">
        <Prompt />
        <Feedback slug={slug} email={profile.email} />
      </div>
    </article>
  );
}
