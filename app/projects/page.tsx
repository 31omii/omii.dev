import Link from "next/link";
import { profile } from "@/data/profile";
import { meta } from "@/lib/site";
import { Lines } from "@/components/lines";
export const metadata = meta("projects", profile.projectsHeading, "/projects");
export default function Projects() {
  return (
    <div className="index-page relative isolate">
      <Lines />
      <div className="relative">
        <h1 className="index-title" data-perch="projects">
          Projects
        </h1>

        {profile.projects.map((p, i) => (
          <article key={p.slug} className="index-row">
            <span className="index-no">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h2>
                <Link href={"/projects/" + p.slug}>{p.name}</Link>
              </h2>
              <p>{p.summary}</p>
            </div>
            <span className="index-arrow" aria-hidden>
              ↗
            </span>
          </article>
        ))}
      </div>
    </div>
  );
}
