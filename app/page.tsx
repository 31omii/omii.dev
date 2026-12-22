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
  return (
    <div className="home">
      <h1>{profile.name}</h1>
      <p className="hello">
        <Curiosity intro={profile.intro} triggers={profile.triggers} />
      </p>
      {profile.age !== "" && <p>{profile.age} years old</p>}
      <HomeStory work={work} shorts={profile.shorts} />
      <p className="postscript">
        {profile.footer.startsWith("p.s. ") ? (
          <>
            <span className="postscript-lead">p.s.</span>{" "}
            {profile.footer.slice(5)}
          </>
        ) : (
          profile.footer
        )}
      </p>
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
