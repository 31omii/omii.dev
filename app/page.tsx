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
        {profile.intro}{" "}
        <Curiosity trigger={profile.trigger} roles={profile.roles} />
      </p>
      {profile.age !== "" && <p>{profile.age} years old</p>}
      <HomeStory work={work} about={[profile.interests]} />
      <p className="postscript">{profile.footer}</p>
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
