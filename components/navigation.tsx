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
      const shortcut = e.key.toLowerCase();
      const href =
        shortcut === "h" ? "/" : pages.find(([k]) => k === shortcut)?.[2];
      if (!href && shortcut !== "t") return;
      e.preventDefault();
      if (href) router.push(href);
      else toggleTheme();
    }
    window.addEventListener("keydown", key);

    return () => {
      window.removeEventListener("keydown", key);
    };
  }, [router]);
  const home = (
    <Link
      className="identity"
      href="/"
      data-perch="name"
      aria-keyshortcuts="h"
      aria-label={path === "/" ? name + ", home" : "Home"}
    >
      {path === "/" ? name : "Home"}
      <kbd aria-hidden="true">[h]</kbd>
    </Link>
  );
  return (
    <header className="mast">
      {path === "/" ? <h1>{home}</h1> : home}
      <nav aria-label="Main" className="topnav">
        {pages.map(([k, label, href]) => (
          <Link
            key={k}
            href={href}
            aria-current={path.startsWith(href) ? "page" : undefined}
            aria-keyshortcuts={k}
          >
            {label}
            <kbd aria-hidden="true">[{k}]</kbd>
          </Link>
        ))}
        <button
          className="theme-switch"
          onClick={toggleTheme}
          aria-keyshortcuts="t"
        >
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
          <kbd aria-hidden="true">[t]</kbd>
        </button>
      </nav>
    </header>
  );
}
