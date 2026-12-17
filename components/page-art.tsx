"use client";

import { useEffect, useRef, type CSSProperties } from "react";

type Page = "projects" | "blogs" | "sketches";

// Each line is a different section through the same family of curves.
// The extra length at both ends leaves room for drift on narrow screens.
function line(page: Page, t: number) {
  switch (page) {
    case "projects":
      return `M-200 ${110 + t * 300} Q${470 + t * 170} ${1250 + t * t * 750} 1200 ${60 + t * 190}`;
    case "blogs":
      return `M-200 ${660 + t * 350} C${110 + t * 180} ${-10 + t * 640} ${650 - t * 250} ${1470 - t * 240} 1200 ${320 + t * 270}`;
    case "sketches":
      return `M-200 ${810 + t * 260} C${150 + t * 120} ${50 + t * 470} ${370 - t * 70} ${1130 + t * 80} ${560 + t * 65} 805 C${720 + t * 130} ${390 + t * 150} ${130 + t * 130} ${510 + t * 470} ${590 + t * 30} ${900 - t * 70} Q900 ${1100 - t * 260} 1200 ${20 + t * 360}`;
  }
}

export function PageArt({ page }: { page: Page }) {
  const surface = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const art = surface.current;
    if (!art || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      art.style.setProperty("--x", (e.clientX / innerWidth - 0.5) * 8 + "%");
      art.style.setProperty("--y", (e.clientY / innerHeight - 0.5) * 14 + "%");
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <svg
      ref={surface}
      className="page-art"
      data-art={page}
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <g>
        {Array.from({ length: 18 }, (_, i) => (
          <path
            key={i}
            d={line(page, i / 17)}
            vectorEffect="non-scaling-stroke"
            style={{ "--line": i } as CSSProperties}
          />
        ))}
      </g>
    </svg>
  );
}
