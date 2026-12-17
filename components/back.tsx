import Link from "next/link";
export function Back({ blog = false }: { blog?: boolean }) {
  return (
    <Link
      href={blog ? "/blog" : "/projects"}
      className="mb-8 flex w-fit items-center gap-2 text-pen transition-transform hover:-translate-x-1"
    >
      <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden>
        <path d="M14 8H3m5-5L3 8l5 5" fill="none" stroke="currentColor" />
      </svg>
      Back to {blog ? "blogs" : "projects"}
    </Link>
  );
}
