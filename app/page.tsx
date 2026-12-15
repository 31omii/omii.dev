import { profile } from "@/data/profile";
import { HomeStory, Photos } from "@/components/home";
import { Social } from "@/components/social";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  const work = [
    profile.current,
    ...profile.experience,
    ...(profile.education ? [profile.education] : []),
  ];
  const featured = profile.featured.flatMap((slug) =>
    profile.projects
      .filter((p) => p.slug === slug)
      .map((p) => ({
        name: p.name,
        period: p.period,
        prefix: "",
        suffix: "",
        href: "/projects/" + p.slug,
        paragraphs: [p.description, p.summary, p.stack.join(" · ")],
      })),
  );
  return (
    <div className="pt-6 pb-12">
      <div className="flex max-w-lg flex-col text-sm text-zinc-500">
        <header className="mb-2 flex flex-wrap items-baseline gap-x-3">
          <h1
            data-perch="name"
            className="text-2xl font-medium tracking-tight text-zinc-950"
          >
            {profile.name}
          </h1>
          {profile.age !== "" && <p>{profile.age} y/o</p>}
        </header>
        <HomeStory
          work={work}
          projects={featured}
          intro={profile.intro}
          trigger={profile.trigger}
          roles={profile.roles}
          sketchIntro={profile.sketchIntro}
          sketchOutro={profile.sketchOutro}
          ig={profile.instagram}
          igLabel={profile.instagramLabel}
          igNote={profile.instagramNote}
          projectsIntro={profile.projectsIntro}
          about={[...profile.about, profile.interests]}
        />
        <Photos sets={profile.photos} />
        <footer>
          <p className="mt-4 mb-8 pt-2 pl-4 text-xs text-zinc-600">
            {profile.footer}
          </p>
          <Social />
        </footer>
      </div>
    </div>
  );
}
