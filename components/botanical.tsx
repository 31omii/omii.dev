"use client";
import { useEffect, useState, type CSSProperties } from "react";

// Five arrangements of three blooms. Each starts at the right edge of the viewport.
const arrangements = [
  [
    [124, 285, 75],
    [277, 107, 61],
    [464, 307, 65],
  ],
  [
    [133, 400, 57],
    [251, 162, 81],
    [470, 254, 45],
  ],
  [
    [105, 246, 66],
    [278, 132, 70],
    [430, 263, 57],
  ],
  [
    [109, 371, 64],
    [189, 161, 78],
    [403, 256, 62],
  ],
  [
    [114, 327, 76],
    [310, 243, 62],
    [430, 102, 50],
  ],
];

// Normalized path lengths let a long stem and a short petal share the same animation.
function trace(start: number, duration: number) {
  return {
    pathLength: 1,
    style: {
      "--start": start + "s",
      "--duration": duration + "s",
    } as CSSProperties,
  };
}

const blossomInk = "color-mix(in srgb, currentColor 42%, #ef7fa3)";

// The shallow notch at each petal tip gives the blossom its five-lobed silhouette.
function cherryBlossom(start: number) {
  return (
    <g stroke={blossomInk}>
      {[1, 0.94, 1.03, 0.97, 1.01].map((length, i) => {
        const open = start + 0.1 + i * 0.156;
        return (
          <g key={i} transform={`rotate(${72 * i}) scale(1 ${length})`}>
            <path
              {...trace(open, 0.88)}
              strokeWidth="2.15"
              d="M-5-9 C-20-23-48-49-41-76 C-38-90-25-100-12-99 Q-7-98 0-85 Q8-100 14-98 C35-96 48-75 40-53 C34-34 17-20 5-9"
            />
            <path
              {...trace(open + 0.34, 0.68)}
              className="veins"
              d="M-4-14 Q-23-41-25-64 M1-19 Q9-52 3-74 M6-18 Q26-42 28-61 M-12-34 Q-22-62-17-78"
            />
          </g>
        );
      })}
      <circle {...trace(start, 0.38)} r="9" />
      {Array.from({ length: 15 }, (_, i) => {
        const reach = 32 + 7 * Math.sin(i * 5);
        const time = start + 0.2 + i * 0.041;
        return (
          <g key={i} transform={`rotate(${24 * i + 3 * Math.sin(i)})`}>
            <path {...trace(time, 0.4)} d={`M0-6 Q-4-17 0 ${-reach}`} />
            <circle {...trace(time + 0.34, 0.22)} cy={-reach} r="2.35" />
          </g>
        );
      })}
    </g>
  );
}

function sprig(x: number, y: number, r: number, i: number, variant: number) {
  const delay = i * 0.22;
  const start = 570 + i * 38;
  const bend = i === 0 ? 40 : i === 1 ? -30 : 74;
  const dx = 665 - x,
    dy = start - y;
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const stem = `M665 ${start} Q${x + dx * 0.27 + bend} ${y + dy * 0.74} ${x + 6} ${y + 12}`;
  return (
    <g key={i}>
      <path {...trace(delay, 1.58)} className="stem" d={stem} />
      <path
        {...trace(delay + 0.06, 1.58)}
        className="stem veins"
        d={stem}
        transform="translate(2 -2)"
      />
      {[0.32, 0.49, 0.76].map((t, j) => {
        const leaf = delay + 0.48 + (2 - j) * 0.31;
        const lx = x + dx * t * t + 2 * t * (1 - t) * (dx * 0.27 + bend);
        const ly = y + dy * t * t + 2 * t * (1 - t) * dy * 0.74;
        const side = j === 1 ? -1 : (i + j + variant) % 2 ? 1 : -1;
        return (
          <g
            key={j}
            transform={`translate(${lx} ${ly}) rotate(${angle + side * (42 + 9 * j)}) scale(${j === 1 ? 0.6 : 0.66 + 0.14 * j} ${side * (0.58 + i * 0.1)})`}
          >
            {j === 1 ? (
              <>
                <path
                  {...trace(leaf, 0.7)}
                  d="M0 0 Q-48 14-90-10 M-49 2 Q-73 11-77 31"
                />
                <path
                  {...trace(leaf + 0.32, 0.65)}
                  stroke={blossomInk}
                  d="M-90-10 C-109-4-126-21-114-37 C-96-43-84-26-90-10 Q-107-15-114-37 M-77 31 C-94 37-92 58-79 61 C-65 59-63 39-77 31 Q-84 46-79 61"
                />
              </>
            ) : (
              <>
                <path
                  {...trace(leaf, 0.7)}
                  d="M0 0 Q-65 58-131 13 C-98 16-61-43 0 0Z"
                />
                <path {...trace(leaf + 0.12, 0.5)} d="M-2 1 Q-49-1-121 13" />
                <path
                  {...trace(leaf + 0.3, 0.46)}
                  className="veins"
                  d="M-17 0l-23-13 M-30 1l-25-14 M-49 3l-22-12 M-64 5l-17-8 M-26 1l-15 18 M-46 3l-18 22 M-67 6l-17 19 M-84 8l-15 13"
                />
              </>
            )}
          </g>
        );
      })}
      <g
        className="bloom"
        transform={`translate(${x} ${y}) rotate(${variant * 29 + i * 64}) scale(${r / 100} ${r / 115})`}
      >
        {cherryBlossom(delay + 1.48)}
      </g>
    </g>
  );
}

export function Botanical() {
  const [flowers, setFlowers] = useState<{
    scene: number;
    draw: boolean;
  } | null>(null);
  useEffect(() => {
    let last = Math.floor(Math.random() * arrangements.length);
    function advance() {
      if (document.hidden) return;
      const draw = location.pathname === "/";
      if (!draw) {
        setFlowers((current) => current ?? { scene: last, draw: false });
        return;
      }
      try {
        const saved = sessionStorage.getItem("omii:flowers");
        if (saved !== null && arrangements[Number(saved)]) last = Number(saved);
        sessionStorage.setItem(
          "omii:flowers",
          String((last + 1) % arrangements.length),
        );
      } catch {
        /* Private browsing can restrict storage. */
      }
      setFlowers({ scene: last, draw });
      last = (last + 1) % arrangements.length;
    }
    const frame = requestAnimationFrame(advance);
    document.addEventListener("visibilitychange", advance);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", advance);
    };
  }, []);
  if (!flowers) return null;
  const { scene, draw } = flowers;
  return (
    <svg
      key={scene}
      className="botanical"
      data-scene={scene}
      data-draw={draw || undefined}
      aria-hidden="true"
      viewBox="0 0 600 680"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {arrangements[scene].map(([x, y, r], i) => sprig(x, y, r, i, scene))}
    </svg>
  );
}
