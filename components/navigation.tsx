"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

function toggleTheme() {
  const root = document.documentElement;
  const next = getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("omii:theme", next);
  } catch {
    /* The choice still applies in this tab. */
  }
}

const pages = [
  ["h", "Home", "/"],
  ["p", "Projects", "/projects"],
  ["b", "Blogs", "/blog"],
  ["s", "Sketches", "/sketches"],
];
export function Navigation({ name }: { name: string }) {
  const path = usePathname(),
    router = useRouter();
  useEffect(() => {
    function key(e: KeyboardEvent) {
      const el = e.target as HTMLElement;
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.shiftKey ||
        e.repeat ||
        e.isComposing ||
        document.querySelector("dialog[open]") ||
        el.isContentEditable ||
        el.closest("input,textarea,select,[role=textbox]")
      )
        return;
      const item = pages.find(([k]) => k === e.key.toLowerCase());
      if (item) {
        e.preventDefault();
        router.push(item[2]);
      }
    }
    window.addEventListener("keydown", key);

    return () => {
      window.removeEventListener("keydown", key);
    };
  }, [router]);
  return (
    <header className="mast">
      {path === "/" ? (
        <h1 className="identity" data-perch="name">
          {name}
        </h1>
      ) : (
        <Link className="identity" href="/" data-perch="name">
          {name}
        </Link>
      )}
      <nav aria-label="Main" className="topnav">
        {pages
          .filter(([k]) => k !== "h" || path !== "/")
          .map(([k, label, href]) => (
            <Link
              key={k}
              href={href}
              aria-current={
                (href === "/" ? path === "/" : path.startsWith(href))
                  ? "page"
                  : undefined
              }
              aria-keyshortcuts={k}
            >
              {label}
              <kbd aria-hidden="true">{k}</kbd>
            </Link>
          ))}
        <button
          className="theme-switch"
          onClick={toggleTheme}
          aria-label="Switch light and dark theme"
        >
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            width="19"
            height="19"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          >
            <g className="sun">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
            </g>
            <path
              className="moon"
              d="M21 13A9 9 0 1 1 11 3a7.4 7.4 0 0 0 10 10Z"
            />
          </svg>
        </button>
      </nav>
    </header>
  );
}
