import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import Image from "next/image";
import { Counter } from "@/components/counter";
export function useMDXComponents(
  components: MDXComponents = {},
): MDXComponents {
  return {
    Counter,
    a: ({ href, ...props }) =>
      href?.startsWith("/") && !href.startsWith("//") ? (
        <Link href={href} {...props} />
      ) : (
        <a href={href} {...props} />
      ),
    img: ({ src, alt, width, height }) =>
      typeof src === "string" ? (
        <Image
          src={src}
          alt={alt || ""}
          width={Number(width) || 900}
          height={Number(height) || 600}
          sizes="(max-width:768px) 90vw,768px"
        />
      ) : null,
    table: (props) => (
      <div className="overflow-x-auto">
        <table {...props} />
      </div>
    ),
    ...components,
  };
}
