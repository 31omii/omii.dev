import { profile as p } from "@/data/profile";
export function Social() {
  const links = [
    [
      p.xLabel,
      p.x,
      <path
        key="x"
        d="M2 2h4.3L9 6l3.4-4H14L9.6 7l4.6 7H10L7 9.4 3 14H1.6l4.8-5.6z"
      />,
    ],
    [
      "GitHub",
      p.github,
      <g key="git">
        <circle cx="8" cy="8" r="8" />
        <path
          fill="white"
          d="M4 6 4.2 3 6 4Q8 3 10 4L12 3v3q2 4-3 5v3H7v-2q-2 1-3-1l-1-1q1-.4 2 1h2Q2 10 4 6"
        />
      </g>,
    ],
    [
      "linkedin",
      p.linkedin,
      <g key="in">
        <rect x="1" y="1" width="14" height="14" rx="2" />
        <path
          d="M4.5 6v6M4.5 4v1M7.5 6v6M7.5 8c1-3 4-2 4 0v4"
          stroke="white"
          strokeWidth="1.4"
          fill="none"
        />
      </g>,
    ],
    [
      "email",
      p.email ? "mailto:" + p.email : "",
      <path
        key="mail"
        d="M2 3.5h12v9H2zm0 0 6 5 6-5"
        fill="none"
        stroke="currentColor"
      />,
    ],
  ] as const;
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-3">
      {links.map(
        ([label, url, icon]) =>
          url && (
            <a
              key={label}
              data-perch={label}
              aria-label={label}
              href={url}
              className="flex items-center gap-2 transition-colors duration-200 hover:text-zinc-950"
            >
              <svg width="16" height="16" fill="currentColor" aria-hidden>
                {icon}
              </svg>
              <span className="hidden sm:inline">{label}</span>
            </a>
          ),
      )}
    </div>
  );
}
