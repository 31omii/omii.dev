import { profile } from "@/data/profile";
import { HomeStory, Curiosity } from "@/components/home";
import { LocalTime, NavLinks } from "@/components/navigation";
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
        paragraphs:
          p.slug === "f1-leaderboard"
            ? profile.about
            : [p.description, p.summary, p.stack.join(" · ")],
      })),
  );
  return (
    <div className="home">
      <header>
        <h1 data-perch="name">{profile.name}</h1>
        <div className="byline">
          <a href={profile.x}>{profile.xLabel}</a>
          <span>·</span>
          {profile.location}
          <span>·</span>
          <LocalTime zone={profile.timeZone} />
        </div>
      </header>
      <p className="hello">
        {profile.intro}{" "}
        <Curiosity trigger={profile.trigger} roles={profile.roles} />
      </p>
      {profile.age !== "" && <p>{profile.age} years old</p>}
      <HomeStory
        work={work}
        projects={featured}
        about={[profile.interests, profile.footer]}
        projectsIntro={profile.projectsIntro}
      />
      <NavLinks path="/" />
      <footer className="contact">
        <Social />
        {profile.instagramNote && (
          <p>
            <a href={profile.instagram}>{profile.instagramLabel}</a>{" "}
            {profile.instagramNote}
          </p>
        )}
      </footer>
    </div>
  );
}
