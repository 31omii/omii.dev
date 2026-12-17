"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";

// Coordinates of the stem joints in the drawing, followed by scale and tilt.
const sprays = [
  [
    [153, 442, 0.85, -38],
    [362, 306, 1.12, -22],
    [557, 179, 0.72, 6],
  ],
  [
    [186, 347, 1.08, -26],
    [372, 467, 0.7, -45],
    [491, 221, 1, -11],
  ],
  [
    [165, 456, 0.78, -44],
    [308, 246, 0.9, -16],
    [508, 361, 1.12, 5],
  ],
  [
    [141, 365, 0.8, -20],
    [351, 334, 1.2, -15],
    [544, 207, 0.76, 7],
  ],
  [
    [166, 435, 0.98, -30],
    [326, 230, 0.82, -20],
    [530, 372, 1.05, -4],
  ],
];

function wildflower(
  [x, y, scale, angle]: number[],
  index: number,
  variant: number,
) {
  let paths: React.ReactNode[] = [];
  const delay = index * 0.18;
  function pen(d: string, start: number, time: number, fine = false) {
    paths.push(
      <path
        key={paths.length}
        d={d}
        className={fine ? "fine" : undefined}
        pathLength={1}
        style={
          {
            "--start": (start + delay).toFixed(2) + "s",
            "--duration": time + "s",
          } as CSSProperties
        }
      />,
    );
  }

  // Quadratic stems share a starting edge. Sample their tangents for the leaves.
  const root = 646 - index * 29;
  const bend = x + 32 + index * 12;
  const rise = root - (root - y) * 0.2;
  pen(`M690 ${root} Q${bend} ${rise} ${x} ${y}`, 0, 1.52);
  pen(
    `M690 ${root + 5} Q${bend - 8} ${rise + 3} ${x + 3} ${y}`,
    0.06,
    1.52,
    true,
  );
  for (let j = 0; j < 3; j++) {
    const t = 0.28 + j * 0.24;
    const u = 1 - t;
    const px = u * u * 690 + 2 * t * u * bend + t * t * x;
    const py = u * u * root + 2 * t * u * rise + t * t * y;
    const dir = Math.atan2(
      u * (rise - root) + t * (y - rise),
      u * (bend - 690) + t * (x - bend),
    );
    const tilt = dir + ((j + index + variant) % 2 ? 1 : -1) * (0.76 + j * 0.13);
    const len = (112 - 17 * j) * scale;
    const dx = len * Math.cos(tilt),
      dy = len * Math.sin(tilt);
    const leaf = (a: number, b: number) =>
      `${px + a * dx - b * dy} ${py + a * dy + b * dx}`;
    const start = t * 1.4;
    if (j === 2) {
      pen(
        `M${px} ${py}q${dx * 0.4} ${dy * 0.23} ${dx} ${dy}Q${leaf(1.22, -0.26)} ${leaf(1.5, 0)} Q${leaf(1.25, 0.2)} ${leaf(1, 0)}`,
        start,
        0.7,
      );
      pen(
        `M${leaf(1, 0)} Q${leaf(1.2, -0.09)} ${leaf(1.5, 0)}`,
        start + 0.33,
        0.4,
        true,
      );
    } else {
      pen(
        `M${px} ${py} C${leaf(0.24, -0.23)} ${leaf(0.68, -0.17)} ${leaf(1, 0)} Q${leaf(0.26, 0.22)} ${px} ${py}`,
        start,
        0.85,
      );
      pen(
        `M${px} ${py} Q${leaf(0.4, -0.07)} ${leaf(1, 0)} M${leaf(0.25, -0.02)}L${leaf(0.43, -0.14)} M${leaf(0.47, -0.03)} L${leaf(0.68, 0.07)}`,
        start + 0.2,
        0.58,
        true,
      );
    }
  }

  const stems = paths;
  paths = [];
  // Shorter spokes sit in the centre of the loose oval flower head.
  const count = Math.round(34 * scale);
  pen("M-6 -1q6 -5 12 0q-6 6 -12 0 M-3 3q4 3 7 0", 1.42, 0.23);
  pen("M-94 -108C-94 -169 96 -171 94 -107S-94 -47 -94 -108Z", 1.95, 1.25, true);
  for (let n = 0; n < count; n++) {
    const a = n * 2.4 + variant * 1.31 + index;
    const r = Math.sqrt((n + 1) / count);
    const fx = 95 * r * Math.cos(a);
    const fy = -109 + 45 * r * Math.sin(a);
    const start = 1.46 + (n % 7) * 0.065;
    const size = 4.7 + 1.9 * Math.sin(7 * a);
    pen(
      `M0 0 Q${fx * 0.22 + 8 * Math.sin(a * 3)} ${fy * 0.77} ${fx} ${fy}`,
      start,
      0.87,
      n % 3 === 0,
    );
    // Draw a small uneven five-petal outline around the tip of each spoke.
    const petal = (i: number, k: number) =>
      `${fx + size * k * Math.cos(a + i * Math.PI * 0.4)} ${fy + size * k * 0.86 * Math.sin(a + i * Math.PI * 0.4)}`;
    let outline = "M" + petal(0, 0.48);
    for (let i = 0; i < 5; i++)
      outline += `Q${petal(i + 0.5, 1.65)} ${petal(i + 1, 0.48)}`;
    pen(outline + "Z", start + 0.84, 0.49);
  }
  return (
    <g key={index}>
      {stems}
      <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
        {paths}
      </g>
    </g>
  );
}

export function Botanical() {
  const path = usePathname();
  const [variant, setVariant] = useState<number | null>(null);
  useEffect(() => {
    let last = Math.floor(Math.random() * sprays.length);
    function advance() {
      if (document.hidden) return;
      try {
        const saved = sessionStorage.getItem("omii:spray");
        if (saved !== null && sprays[Number(saved)]) last = Number(saved);
        sessionStorage.setItem(
          "omii:spray",
          String((last + 1) % sprays.length),
        );
      } catch {
        /* Private browsing can restrict storage. */
      }
      setVariant(last);
      last = (last + 1) % sprays.length;
    }
    const frame = requestAnimationFrame(advance);
    document.addEventListener("visibilitychange", advance);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", advance);
    };
  }, []);
  const home = path === "/";
  if (!home && !["/projects", "/blog", "/sketches"].includes(path)) return null;
  const scene = home ? variant : 0;
  if (scene === null) return null;
  return (
    <svg
      key={scene}
      className="botanical"
      data-scene={scene}
      aria-hidden="true"
      viewBox="0 0 660 720"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {sprays[scene].map((joint, i) => wildflower(joint, i, scene))}
    </svg>
  );
}
