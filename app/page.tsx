import { profile } from "@/data/profile";
import { HomeStory, Curiosity } from "@/components/home";
import { Social } from "@/components/social";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  const work = [
    ...(profile.education ? [profile.education] : []),
    profile.current,
    ...profile.experience,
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
    <>
      <h1 className="hello">
        {profile.intro}{" "}
        <Curiosity trigger={profile.trigger} roles={profile.roles} />
      </h1>
      {profile.age !== "" && <p>{profile.age} years old</p>}
      <HomeStory
        work={work}
        projects={featured}
        about={profile.about}
        interests={profile.interests}
      />
      <footer className="contact">
        <Social />
        {profile.instagramNote && (
          <p>
            <a href={profile.instagram}>{profile.instagramLabel}</a>{" "}
            {profile.instagramNote}
          </p>
        )}
        <p>{profile.footer}</p>
      </footer>
    </>
  );
}
