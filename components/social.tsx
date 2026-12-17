import { profile as p } from "@/data/profile";
export function Social() {
  const links = [
    ["GitHub", p.github],
    ["LinkedIn", p.linkedin],
    ["X", p.x],
    ["Email", p.email ? "mailto:" + p.email : ""],
  ];
  return (
    <div className="social">
      {links.map(
        ([label, url]) =>
          url && (
            <a key={label} data-perch={label} href={url}>
              {label}
              {label === "Email" && <span aria-hidden> ↗</span>}
            </a>
          ),
      )}
    </div>
  );
}
