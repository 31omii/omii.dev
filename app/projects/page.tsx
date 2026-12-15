import Link from "next/link";
import { profile } from "@/data/profile";
import { meta } from "@/lib/site";
import { Lines } from "@/components/lines";
export const metadata = meta("projects", profile.projectsHeading, "/projects");
export default function Projects() {
  return (
    <div className="relative isolate min-h-dvh">
      <Lines />
      <div className="relative z-10 flex flex-col py-8">
        <h1 className="mb-4 text-2xl font-medium tracking-tight">projects</h1>
        <p className="mb-8 text-sm text-zinc-500">{profile.projectsHeading}</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {profile.projects.map((p) => (
            <article
              key={p.slug}
              className="group relative flex min-h-[110px] flex-col rounded-lg border border-zinc-200 bg-white/90 p-3 transition-colors duration-200 hover:border-zinc-400 hover:bg-zinc-50 focus-within:border-zinc-400 focus-within:bg-zinc-50"
            >
              <h2 className="mb-1">
                <Link
                  className="text-base font-medium before:absolute before:inset-0"
                  href={"/projects/" + p.slug}
                >
                  {p.name}
                </Link>
              </h2>
              <p className="text-sm text-pretty text-zinc-600 transition-colors duration-200 group-hover:text-zinc-700">
                {p.summary}
              </p>
              {p.badge && (
                <span className="mt-3 w-fit rounded-sm border border-zinc-300 px-1.5 py-0.5 text-[10px] text-zinc-700">
                  {p.status}
                </span>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
