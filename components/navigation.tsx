"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
const pages = [
  ["h", "home", "/"],
  ["b", "blog", "/blog"],
  ["p", "projects", "/projects"],
  ["s", "sketches", "/sketches"],
];
export function Navigation() {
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
    <nav
      aria-label="Main"
      className="topnav sticky top-0 z-[100] flex items-center gap-3 min-[370px]:gap-4 sm:gap-6 py-6 text-sm max-[350px]:text-xs backdrop-blur-md transition-[opacity,transform] duration-300"
    >
      {pages.map(([k, label, href]) => (
        <Link
          key={k}
          href={href}
          aria-current={
            (href === "/" ? path === "/" : path.startsWith(href))
              ? "page"
              : undefined
          }
          aria-keyshortcuts={k}
          className="text-zinc-500 transition-colors duration-200 hover:text-zinc-900 aria-[current=page]:text-zinc-950"
        >
          <span className="mr-1 text-zinc-500" aria-hidden>
            [{k}]
          </span>
          {label}
        </Link>
      ))}
    </nav>
  );
}
function Letters({ art }: { art: string }) {
  return (
    <text xmlSpace="preserve">
      {art.split("\n").map((line, i) => (
        <tspan
          x={Array.from(line, (_, i) => i * 11).join(" ")}
          y={18 * i}
          key={i}
        >
          {line.split(/([#=>]+)/).map((run, k) => (
            <tspan key={k} fill={k % 2 ? "#ed8563" : undefined}>
              {run}
            </tspan>
          ))}
        </tspan>
      ))}
    </text>
  );
}
export function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const navigation = performance.getEntriesByType("navigation")[0] as
      PerformanceNavigationTiming | undefined;
    // The root layout stays mounted across App Router links. A reload creates a new document.
    if (
      navigation?.type === "back_forward" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      node.hidden = true;
      return;
    }
    const skip = () => {
      node.hidden = true;
    };
    window.addEventListener("keydown", skip);
    window.addEventListener("pagehide", skip);
    const timer = setTimeout(skip, 3100);
    return () => {
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pagehide", skip);
      clearTimeout(timer);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.animationName === "leave") event.currentTarget.hidden = true;
      }}
      className="curtain"
      onClick={(e) => {
        e.currentTarget.hidden = true;
      }}
    >
      <svg className="opening" viewBox="0 0 640 440" aria-hidden fill="#fff7eb">
        <text x="153" y="337" fill="#776b5b">
          .______________________________.
        </text>
        <g transform="translate(212 152)">
          <g className="kick">
            <Letters
              art={
                "       .-===-.\n    .-' /###\\ '-.\n   /#\\_/#####\\_/#\\\n  /##  '-----'  ##\\\n |  /    / \\    \\  |\n |-'-. /#####\\ .-'-|\n |    \\#######/    |\n  \\## /'-----'\\ ##/\n   \\#/   \\ /   \\#/\n    '-. _###_ .-'\n       '-----'"
              }
            />
          </g>
        </g>
        <g transform="translate(272 111)" fill="#fba276">
          <g className="escape">
            <g className="flutter">
              <Letters art={"  \\   /\n(._\\ /_.)\n (_/ \\_)"} />
            </g>
          </g>
        </g>
        <g transform="translate(8 138)">
          <g className="boot">
            <Letters
              art={
                "   |         |\n   |=========|\n   |---------|\n   |  :   :  |\n   |  :   :  |\n  /'-.___.-./_ \n /##       /_/ /-.\n|##  >>   /_/ /___'-.\n|  >>>  .----.   _   )\n|______'______'_____/\n  '=='    '='   '='"
              }
            />
          </g>
        </g>
        <g className="scuff" fill="#f7bf72">
          <text x="150" y="330">
            .*· ,
          </text>
          <text x="228" y="356">
            / ’ ·
          </text>
        </g>
      </svg>
    </div>
  );
}
