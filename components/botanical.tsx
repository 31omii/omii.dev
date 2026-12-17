"use client";

import { useEffect, useState, type CSSProperties } from "react";

// Each tuple locates the base of a flower spike, then sets its size and lean.
const sprays = [
  [
    [179, 449, 0.87, -30],
    [298, 529, 0.66, -13],
    [346, 310, 1.12, -8],
    [470, 405, 0.87, 6],
    [540, 530, 0.72, 19],
  ],
  [
    [165, 477, 0.7, -28],
    [268, 359, 1, -15],
    [364, 489, 0.8, 5],
    [475, 300, 1.03, 9],
    [548, 452, 0.73, 20],
  ],
  [
    [152, 431, 0.78, -20],
    [257, 494, 0.68, -14],
    [318, 350, 1.08, -18],
    [446, 451, 0.79, 1],
    [526, 327, 0.94, 12],
  ],
  [
    [194, 446, 0.96, -29],
    [294, 507, 0.74, -21],
    [364, 295, 1.05, -3],
    [447, 519, 0.68, 9],
    [520, 404, 0.94, 17],
  ],
  [
    [157, 498, 0.69, -28],
    [280, 367, 0.93, -19],
    [388, 308, 1.08, 2],
    [461, 458, 0.78, 5],
    [538, 525, 0.79, 19],
  ],
];

// A curved stalk, narrow paired leaves and uneven tiers of hanging flowers.
function lavender(
  [x, y, scale, angle]: number[],
  index: number,
  variant: number,
) {
  const strokes: React.ReactNode[] = [];
  function pen(d: string, start: number, duration: number, kind = "") {
    strokes.push(
      <path
        key={strokes.length}
        d={d}
        pathLength={1}
        className={kind || undefined}
        style={
          {
            "--start": (start + index * 0.085).toFixed(2) + "s",
            "--duration": duration + "s",
          } as CSSProperties
        }
      />,
    );
  }
  const root = 323 + index * 43;
  const bend = x - Math.tan((angle * Math.PI) / 180) * (738 - y) * 0.52;
  pen(`M${root} 738 Q${bend} ${(y + 738) / 2} ${x} ${y}`, 0, 1.26);
  pen(
    `M${root + 3} 738 Q${bend + 6} ${(y + 738) / 2} ${x + 2} ${y}`,
    0.05,
    1.23,
    "fine",
  );

  for (let i = 0; i < 4; i++) {
    const t = 0.14 + 0.179 * i + 0.026 * (index % 3);
    const u = 1 - t;
    const lx = root * u * u + 2 * bend * u * t + x * t * t;
    const ly = 738 * u + y * t;
    const side = (i + index) % 2 ? -1 : 1;
    if (i === 3 && (index === 1 || index === 3)) continue;
    const dx = side * (83 - i * 12) * scale + (x - root) * 0.09;
    const dy = -(38 + ((i * 29 + index * 17) % 48)) * scale;
    const leaf = (n: number, b: number) =>
      `${lx + dx * n + b * side} ${ly + dy * n + b * 0.45}`;
    pen(
      `M${lx} ${ly} C${leaf(0.34, -13)} ${leaf(0.72, -26)} ${leaf(1, 0)} Q${leaf(0.64, 1)} ${lx} ${ly}Z`,
      t,
      0.7,
    );
    pen(
      `M${lx} ${ly}Q${leaf(0.54, -16)} ${leaf(0.92, -3)}`,
      t + 0.09,
      0.55,
      "fine",
    );
  }
  const stalk = strokes.splice(0);

  pen("M0 2Q-3 -104 1 -218 M2 1Q0 -97 3 -213", 1.19, 1.5);
  for (let i = 0; i < 8; i++) {
    const h = -i * 39 + i * i * 1.52;
    const size = 1.03 - i * 0.067;
    const start = 1.24 + i * 0.15;
    for (const side of [-1, 1]) {
      const j = i * 13 + index * 7 + variant * 3 + side;
      const sign = side * size;
      const node = h + Math.sin(j) * 4;
      const p = (dx: number, dy: number) => `${sign * dx} ${node + size * dy}`;
      // Pointed sepals sit behind the open lips, with smaller buds at the tip.
      pen(
        `M${p(0, 3)} Q${p(11, 5)} ${p(18, -10)} Q${p(9, -6)} ${p(4, -8)} L${p(3, -14)} Z`,
        start,
        0.39,
        "fine",
      );
      if (i < 6 && j % 5 !== 0) {
        const reach = 25 + 6 * Math.cos(j);
        const length = 20 + 6 * Math.sin(j * 1.7);
        pen(
          `M${p(4, -3)} C${p(10, -14)} ${p(reach, -6)} ${p(reach - 5, 8)}
          Q${p(reach - 5, 14)} ${p(reach + 6, length)}
          q${-sign * 3} ${size * 4} ${-sign * 8} ${size * 2}
          C${p(reach - 6, length + 6)} ${p(10, 14)} ${p(14, 6)}
          Q${p(15, 1)} ${p(4, -3)}Z`,
          start + 0.07,
          0.52,
          "petal",
        );
        pen(
          `M${p(7, -4)} Q${p(reach - 9, -4)} ${p(reach - 9, 10)} L${p(reach - 2, length - 1)} M${p(10, 1)}l${sign * 3} ${size * 9}`,
          start + 0.21,
          0.39,
          "fine",
        );
      } else {
        pen(
          `M${p(2, 0)}Q${p(2, -10)} ${p(17, -19)} Q${p(20, -6)} ${p(2, 0)}Z`,
          start,
          0.48,
          "petal",
        );
      }
      pen(
        `M${p(0, 1)}Q${p(9, 0)} ${p(6, 11)}L${p(2, 9)}L${p(-1, 13)}Z`,
        start + 0.12,
        0.38,
      );
    }
  }
  pen("M1 -208Q-12 -219 1 -238Q14 -222 1 -208ZM0 -210L1 -232", 2.42, 0.5);
  return (
    <g key={index}>
      {stalk}
      <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
        {strokes}
      </g>
    </g>
  );
}

export function Botanical() {
  const [spray, setSpray] = useState<{ scene: number; draw: boolean } | null>(
    null,
  );
  useEffect(() => {
    let last = Math.floor(Math.random() * sprays.length);
    function advance() {
      if (document.hidden) return;
      const draw = location.pathname === "/";
      if (!draw) {
        setSpray((current) => current ?? { scene: last, draw: false });
        return;
      }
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
      setSpray({ scene: last, draw });
      last = (last + 1) % sprays.length;
    }
    const frame = requestAnimationFrame(advance);
    document.addEventListener("visibilitychange", advance);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", advance);
    };
  }, []);
  if (!spray) return null;
  const { scene, draw } = spray;
  return (
    <svg
      key={scene}
      className="botanical"
      data-scene={scene}
      data-draw={draw || undefined}
      aria-hidden="true"
      viewBox="0 0 660 720"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {sprays[scene].map((joint, i) => lavender(joint, i, scene))}
    </svg>
  );
}
