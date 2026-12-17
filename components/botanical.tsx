"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

// Five arrangements of three blooms. Each starts at the right edge of the viewport.
const arrangements = [
  [
    [124, 285, 75],
    [277, 107, 61],
    [409, 345, 65],
  ],
  [
    [133, 400, 57],
    [251, 162, 81],
    [470, 254, 45],
  ],
  [
    [105, 246, 66],
    [278, 132, 70],
    [333, 421, 57],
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

function flower(petals: number) {
  return (
    <>
      {Array.from({ length: petals }, (_, i) => {
        const n = 100 + Math.sin(i * 5) * 10;
        const w = 265 / petals;
        return (
          <g
            key={i}
            transform={`rotate(${(360 * i) / petals + Math.cos(i * 8) * 4}) scale(${w / 30} ${n / 100})`}
          >
            <path d="M-6-14 C-18-31 -40-77 -21-96 Q-13-105 -4-98 Q0-95 5-101 C17-116 36-89 26-65 Q22-42 7-14" />
            <path
              className="veins"
              d="M-3-15 Q-16-51 -11-88 M3-16 C13-34 17-63 14-87 M0-16 Q-1-47 4-71 M6-21 Q19-43 22-66 M-7-21 Q-22-55 -20-70 M-16-96l7 5 M10-101l-5 7"
            />
          </g>
        );
      })}
      <circle r="16" />
      {Array.from({ length: 36 }, (_, i) => {
        const a = i * 2.4,
          r = Math.sqrt(i) * 2.9;
        return (
          <circle
            key={i}
            cx={Math.sin(a) * r}
            cy={Math.cos(a) * r}
            r={1 + (i % 4) * 0.26}
          />
        );
      })}
    </>
  );
}

function sprig(x: number, y: number, r: number, i: number, variant: number) {
  const start = 570 + i * 38;
  const bend = i === 0 ? 40 : i === 1 ? -30 : 74;
  const dx = 665 - x,
    dy = start - y;
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const stem = `M665 ${start} Q${x + dx * 0.27 + bend} ${y + dy * 0.74} ${x + 6} ${y + 12}`;
  return (
    <g key={i} style={{ animationDelay: i * 0.23 + "s" }}>
      <path pathLength="1" className="stem" d={stem} />
      <path
        pathLength="1"
        className="stem veins"
        d={stem}
        transform="translate(2 -2)"
      />
      {[0.32, 0.55, 0.76].map((t, j) => {
        const lx = x + dx * t * t + 2 * t * (1 - t) * (dx * 0.27 + bend);
        const ly = y + dy * t * t + 2 * t * (1 - t) * dy * 0.74;
        const side = (i + j + variant) % 2 ? 1 : -1;
        return (
          <g
            key={j}
            transform={`translate(${lx} ${ly}) rotate(${angle + side * (42 + 9 * j)}) scale(${0.66 + 0.14 * j} ${side * (0.58 + i * 0.1)})`}
          >
            <g
              className="leaf"
              style={{ animationDelay: 0.55 + (2 - j) * 0.33 + i * 0.25 + "s" }}
            >
              {j === 1 ? (
                <>
                  <path d="M0 0 Q-40 13-90-10 M-90-10 Q-119-5-113-38 Q-84-36-90-10Z" />
                  <path
                    className="veins"
                    d="M-90-10 Q-107-23-113-38 M-94-10 Q-115-17-113-38 M-90-11l-19 4 M-90-11l4-16"
                  />
                </>
              ) : (
                <>
                  <path d="M0 0 Q-65 58-131 13 C-98 16-61-43 0 0Z" />
                  <path d="M-2 1 Q-49-1-121 13" />
                  <path
                    className="veins"
                    d="M-17 0l-23-13 M-30 1l-25-14 M-49 3l-22-12 M-64 5l-17-8 M-26 1l-15 18 M-46 3l-18 22 M-67 6l-17 19 M-84 8l-15 13"
                  />
                </>
              )}
            </g>
          </g>
        );
      })}
      <g
        transform={`translate(${x} ${y}) rotate(${variant * 29 + i * 64}) scale(${r / 100} ${r / 115})`}
      >
        <g className="bloom" style={{ animationDelay: 1.05 + i * 0.26 + "s" }}>
          {flower(8 + ((variant + i) % 5))}
        </g>
      </g>
    </g>
  );
}

function Illustration({ index }: { index: number }) {
  return (
    <motion.svg
      data-scene={index}
      viewBox="0 0 600 680"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55 }}
    >
      {arrangements[index].map(([x, y, r], i) => sprig(x, y, r, i, index))}
    </motion.svg>
  );
}

// Keep the sequence across reloads and advance once per visible tab return.
export function Botanical() {
  const path = usePathname();
  const [index, setIndex] = useState<number | null>(null);
  useEffect(() => {
    const key = "omii:flowers";
    let previous = -1;
    try {
      const saved = sessionStorage.getItem(key);
      if (saved !== null && arrangements[Number(saved)])
        previous = Number(saved);
    } catch {
      /* Storage may be disabled. */
    }
    let frame = 0;
    function next() {
      previous =
        previous < 0
          ? Math.floor(Math.random() * arrangements.length)
          : (previous + 1) % arrangements.length;
      try {
        sessionStorage.setItem(key, String(previous));
      } catch {
        /* Continue in memory. */
      }
      setIndex(previous);
    }
    function visible() {
      cancelAnimationFrame(frame);
      if (!document.hidden) frame = requestAnimationFrame(next);
    }
    visible();
    document.addEventListener("visibilitychange", visible);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", visible);
    };
  }, []);
  if (path !== "/" || index === null) return null;
  return (
    <div className="botanical" aria-hidden>
      <AnimatePresence>
        <Illustration index={index} key={index} />
      </AnimatePresence>
    </div>
  );
}
