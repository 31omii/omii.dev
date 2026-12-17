import { profile } from "@/data/profile";

const links = [
  [
    "GitHub",
    profile.github,
    "M12 .8a11.5 11.5 0 0 0-3.6 22.42c.58.1.79-.25.79-.56v-2.2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.78 0C17.15 5.16 18.12 5.47 18.12 5.47c.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.27 5.69.42.36.78 1.06.78 2.14v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .8Z",
  ],
  [
    "LinkedIn",
    profile.linkedin,
    "M3 1.5h18A1.5 1.5 0 0 1 22.5 3v18a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 21V3A1.5 1.5 0 0 1 3 1.5Zm1.6 8v10H8v-10Zm1.7-5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM10 9.5v10h3.2v-5.3c0-2.8 3.5-3 3.5 0v5.3h3.2v-6.2c0-5.1-5.3-4.9-6.8-2.6V9.5Z",
  ],
  [
    "X",
    profile.x,
    "M2 2h6.3l5.1 6.9L19.4 2h2.2l-7.2 8.3L22.6 22h-6.2l-5.6-7.8L4 22H1.8l8-9.2Zm3 1.6 12.2 16.8h2.3L7.4 3.6Z",
  ],
  [
    "Email",
    profile.email && "mailto:" + profile.email,
    "M4 4h16q3 0 3 3v10q0 3-3 3H4q-3 0-3-3V7q0-3 3-3Zm-1 3 9 6 9-6V5l-9 6-9-6Z",
  ],
] as const;

export function Social() {
  return (
    <div className="social">
      {links.map(
        ([label, url, path]) =>
          url && (
            <a key={label} href={url} data-perch={label} aria-label={label}>
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="currentColor"
                fillRule="evenodd"
              >
                <path d={path} />
              </svg>
              <span aria-hidden>{label}</span>
            </a>
          ),
      )}
    </div>
  );
}
