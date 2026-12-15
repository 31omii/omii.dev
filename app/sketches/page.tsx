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
                    alt=""
                    sizes="(max-width:559px) 112px,164px"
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
    <div className="max-w-2xl py-8">
      <h1 className="mb-4 text-2xl font-medium tracking-tight">sketches</h1>
      <figure className="text-sm text-zinc-500 text-pretty">
        <blockquote>
          “Mujhko marne ke baad famous karke Van Gogh banaalo”
        </blockquote>
        <figcaption className="mt-1 text-xs">
          —{" "}
          <a
            className="underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-950 hover:decoration-current"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Yashraj on Apple Music"
            href="https://music.apple.com/in/artist/yashraj/1530263031"
          >
            yashraj
          </a>
        </figcaption>
      </figure>
      <Collections />
    </div>
  );
}
