import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
const root = join(process.cwd(), "content/posts");
function date(value: unknown, file: string) {
  const input =
    value instanceof Date ? value.toISOString().slice(0, 10) : String(value);
  const parsed = new Date(input);
  if (
    !/^\d{4}-\d\d-\d\d$/.test(input) ||
    Number.isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== input
  )
    throw Error("Invalid date in " + file);
  return input;
}
function load() {
  return readdirSync(root)
    .filter((file) => file.endsWith(".mdx"))
    .flatMap((file) => {
      const slug = file.slice(0, -4);
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
        throw Error("Invalid slug " + file);
      const { data, content } = matter(readFileSync(join(root, file), "utf8"));
      if (data.published !== true) return [];
      const { title, description } = data;
      if (
        typeof title !== "string" ||
        !title.trim() ||
        typeof description !== "string" ||
        !description.trim()
      )
        throw Error("Missing title or description in " + file);
      return [
        {
          slug,
          title,
          description,
          date: date(data.date, file),
          updatedAt: data.updatedAt ? date(data.updatedAt, file) : undefined,
          content,
        },
      ];
    })
    .sort(
      (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
    );
}
const cached = process.env.NODE_ENV === "production" ? load() : null;
export function posts() {
  return cached ?? load();
}
export function pretty(d: string) {
  return new Date(d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
