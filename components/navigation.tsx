"use client";
import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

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
  ["Home", "/"],
  ["Projects", "/projects"],
  ["Blogs", "/blog"],
  ["Sketches", "/sketches"],
];

export function Navigation() {
  const path = usePathname();

  // Only a fresh page load should play the homepage intro.
  useEffect(() => {
    if (path !== "/") document.documentElement.removeAttribute("data-intro");
  }, [path]);

  return (
    <header className="mast">
      <nav aria-label="Main" className="topnav">
        {pages.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            aria-current={
              path === href || path.startsWith(href + "/") ? "page" : undefined
            }
          >
            {label}
          </Link>
        ))}
        <button className="theme-switch" onClick={toggleTheme}>
          <span className="sr-only">Switch to </span>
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
          <span className="sr-only sun">Light</span>
          <span className="sr-only moon">Dark</span>
        </button>
      </nav>
    </header>
  );
}
