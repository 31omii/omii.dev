import Link from "next/link";
export function Back({ blog = false }: { blog?: boolean }) {
  return (
    <Link
      href={blog ? "/blog" : "/projects"}
      className={
        "flex w-fit items-center gap-2 rounded-sm border border-zinc-200/70 px-4 py-2 text-sm transition-colors hover:border-zinc-200 hover:bg-zinc-200/20 " +
        (blog ? "mb-4" : "mb-6")
      }
    >
      <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden>
        <path d="M14 8H3m5-5L3 8l5 5" fill="none" stroke="currentColor" />
      </svg>
      Back to {blog ? "all blogs" : "projects"}
    </Link>
  );
}
