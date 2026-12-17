"use client";

import { useEffect, useState, type CSSProperties } from "react";

// Coordinates of the stem joints in the drawing, followed by scale and tilt.
const arrangements = [
  [
    [174, 450, 1.03, -36],
    [365, 290, 1.26, -22],
    [555, 178, 0.82, 4],
  ],
  [
    [175, 359, 1.14, -34],
    [354, 486, 0.83, -26],
    [481, 224, 1.2, -10],
  ],
  [
    [168, 459, 0.98, -44],
    [295, 229, 1.08, -19],
    [508, 364, 1.16, 5],
  ],
  [
    [147, 364, 0.94, -21],
    [370, 330, 1.28, -14],
    [550, 192, 0.88, 4],
  ],
  [
    [188, 455, 1.15, -32],
    [318, 218, 0.99, -17],
    [521, 365, 1.15, -5],
  ],
];

function wildflower(
  [x, y, scale, angle]: number[],
  index: number,
  variant: number,
) {
  const stems: React.ReactNode[] = [];
  const florets: React.ReactNode[] = [];
  function addStroke(paths: React.ReactNode[]) {
    return (
      d: string,
      start: number,
      duration: number,
      weight?: "fine" | "stem",
    ) => {
      paths.push(
        <path
          key={paths.length}
          d={d}
          className={weight}
          pathLength={1}
          style={
            {
              "--start": (start + index * 0.24).toFixed(2) + "s",
              "--duration": duration + "s",
            } as CSSProperties
          }
        />,
      );
    };
  }
  const stem = addStroke(stems);
  const flower = addStroke(florets);

  // Two branches enter from the right. The upper stem forks from the middle one.
  const [base, root] = index === 0 ? [685, 747] : [594, 652];
  const bend = x + (index === 2 ? 14 : 40);
  const rise = root - (root - y) * 0.23;
  const trunk = index === 1 ? "M685 719 Q631 692 594 652" : `M${base} ${root}`;
  stem(`${trunk} Q${bend} ${rise} ${x} ${y}`, 0, 1.52, "stem");
  stem(`${trunk} Q${bend - 12} ${rise + 9} ${x + 2} ${y}`, 0.07, 1.52, "fine");
  if (index === 2) stem("M588 656 q-2 -10 11 -8 q5 10 -11 8", 0, 0.22);

  // Place leaves and buds along each curve, angled from its tangent.
  for (let j = 0; j < 3; j++) {
    if (index === 2 && j === 0) continue;
    const t = 0.28 + j * 0.24;
    const u = 1 - t;
    const px = u * u * base + 2 * t * u * bend + t * t * x;
    const py = u * u * root + 2 * t * u * rise + t * t * y;
    const dir = Math.atan2(
      u * (rise - root) + t * (y - rise),
      u * (bend - base) + t * (x - bend),
    );
    const tilt = dir + ((j + index) % 2 ? 1 : -1) * (0.76 + j * 0.13);
    const len = (103 - 17 * j) * Math.min(1, scale);
    const dx = len * Math.cos(tilt),
      dy = len * Math.sin(tilt);
    const leaf = (a: number, b: number) =>
      `${px + a * dx - b * dy} ${py + a * dy + b * dx}`;
    const start = (index === 1 ? 0.52 : 0.25) + t * 1.1;
    if (j === 2) {
      stem(
        `M${px} ${py}q${dx * 0.4} ${dy * 0.23} ${dx} ${dy}Q${leaf(1.22, -0.26)} ${leaf(1.5, 0)} Q${leaf(1.25, 0.2)} ${leaf(1, 0)}`,
        start,
        0.7,
      );
      stem(
        `M${leaf(1, 0)} Q${leaf(1.2, -0.09)} ${leaf(1.5, 0)}`,
        start + 0.33,
        0.4,
        "fine",
      );
    } else {
      stem(
        `M${px} ${py} C${leaf(0.24, -0.23)} ${leaf(0.68, -0.17)} ${leaf(1, 0)} Q${leaf(0.26, 0.22)} ${px} ${py}`,
        start,
        0.85,
      );
      stem(
        `M${px} ${py} Q${leaf(0.4, -0.07)} ${leaf(1, 0)} M${leaf(0.25, -0.02)}L${leaf(0.43, -0.14)} M${leaf(0.47, -0.03)} L${leaf(0.68, 0.07)}`,
        start + 0.2,
        0.58,
        "fine",
      );
    }
  }

  // Shorter spokes sit in the centre of the loose oval flower head.
  const count = Math.round(29 * scale);
  flower("M-6 -1q6 -5 12 0q-6 6 -12 0 M-3 3q4 3 7 0", 1.42, 0.23);
  flower(
    "M-94 -108C-94 -169 96 -171 94 -107S-94 -47 -94 -108Z",
    2.1,
    1.24,
    "fine",
  );
  for (let n = 0; n < count; n++) {
    const a = n * 2.4 + variant * 1.31 + index;
    const r = Math.sqrt((n + 1) / count);
    const fx = 95 * r * Math.cos(a);
    const fy = -109 + 45 * r * Math.sin(a);
    const start = 1.52 + 0.46 * (fx / 190 + 0.5) + 0.16 * r;
    const size = 6.4 + 2.3 * Math.sin(7 * a);
    flower(
      `M0 0 Q${fx * 0.22 + 8 * Math.sin(a * 3)} ${fy * 0.77} ${fx} ${fy}`,
      start,
      0.87,
      n % 3 === 0 ? "fine" : undefined,
    );
    // Draw a small uneven five-petal outline around the tip of each spoke.
    const petal = (i: number, k: number) =>
      `${fx + size * k * Math.cos(a + i * Math.PI * 0.4)} ${fy + size * k * 0.86 * Math.sin(a + i * Math.PI * 0.4)}`;
    let outline = "M" + petal(0, 0.53);
    for (let i = 0; i < 5; i++)
      outline += `Q${petal(i + 0.5, 1.65)} ${petal(i + 1, 0.53)}`;
    flower(outline + "Z", start + 0.86, 0.62);
  }
  return (
    <g key={index}>
      {stems}
      <g
        className="bloom"
        transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}
      >
        {florets}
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
      viewBox="0 0 660 790"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {arrangements[scene].map((joint, i) => wildflower(joint, i, scene))}
    </svg>
  );
}
