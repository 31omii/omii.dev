import { PageArt } from "@/components/page-art";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";
import { meta } from "@/lib/site";

export const metadata = meta(
  "sketches",
  "Sketches by " +
    profile.name +
    " featuring " +
    profile.sketches.map(({ title }) => title).join(", ") +
    ".",
  "/sketches",
);

function Collections() {
  return (
    <nav aria-label="Sketch collections" className="collections grid">
      {profile.sketches.map(({ id, title, works }) => (
        <Link key={id} id={id} className="collection" href={"/sketches/" + id}>
          <span className="prints" aria-hidden="true">
            {works
              .slice(0, 3)
              .reverse()
              .map(({ src }) => (
                <span key={src}>
                  <Image
                    fill
                    loading="eager"
                    alt=""
                    sizes="(max-width:559px) 142px,164px"
                    src={src}
                    className="object-cover"
                  />
                </span>
              ))}
          </span>
          <span className="collection-title">{title}</span>
        </Link>
      ))}
    </nav>
  );
}
export default function Sketches() {
  return (
    <div className="index-page">
      <PageArt page="sketches" />
      <h1 className="index-title" data-perch="sketches">
        Sketches
      </h1>
      <figure className="index-intro text-pretty">
        <blockquote>
          “Mujhko marne ke baad famous karke Van Gogh banaalo”
        </blockquote>
        <figcaption className="mt-2 text-sm">
          —{" "}
          <a
            className="underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Yashraj on Apple Music"
            href="https://music.apple.com/in/artist/yashraj/1530263031"
          >
            Yashraj
          </a>
        </figcaption>
      </figure>
      <Collections />
    </div>
  );
}
