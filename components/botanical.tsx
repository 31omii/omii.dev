"use client";
import { useEffect, useState, type CSSProperties } from "react";

// Each spray starts at a twig joint. Values are x, y, scale and tilt.
const arrangements = [
  [
    [217, 352, 1.07, -54],
    [306, 245, 1, 7],
    [467, 428, 0.83, 26],
  ],
  [
    [215, 366, 0.94, -74],
    [272, 245, 1.06, -12],
    [447, 392, 0.95, 15],
  ],
  [
    [195, 327, 0.92, -45],
    [348, 248, 1.04, 21],
    [433, 441, 0.86, 48],
  ],
  [
    [229, 389, 1.12, -68],
    [286, 247, 1.05, -27],
    [462, 384, 0.98, 2],
  ],
  [
    [193, 352, 0.93, -49],
    [312, 265, 1.14, -3],
    [463, 445, 0.88, 32],
  ],
] as const;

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

// Shorten the near petals of side-facing blossoms and let the stamens lean out.
function blossom(start: number, cup: number) {
  return (
    <>
      {[1, 0.94, 1.03, 0.92, 1.02].map((length, i) => {
        const open = start + i * 0.115;
        const angle = i * 72 + 4 * Math.sin(i * 5);
        const foreshorten =
          1 - (cup * (1 - Math.cos((angle * Math.PI) / 180))) / 2;
        return (
          <g
            key={i}
            transform={`rotate(${angle}) scale(1 ${length * foreshorten})`}
          >
            <path
              {...trace(open, 0.85)}
              fill="var(--color-paper)"
              d="M-3-3 C-9-10-23-16-25-30 C-27-40-18-51-7-50 Q-3-50 0-44 Q4-51 9-49 C23-47 29-33 21-20 C16-13 9-9 3-3"
            />
            <path
              {...trace(open + 0.36, 0.6)}
              className="veins"
              d="M-2-5 Q-14-20-15-32 M1-9 Q6-25 3-37 M4-7 Q15-19 17-29 M-4-14 Q-10-26-8-39"
            />
          </g>
        );
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const angle = i * 2.4;
        const reach = 15 + 5 * Math.sin(i * 5);
        const x = Math.sin(angle) * reach;
        const y = Math.cos(angle) * reach * (1 - cup) - cup * 19;
        const time = start + 0.52 + i * 0.036;
        return (
          <g key={i}>
            <path
              {...trace(time, 0.38)}
              d={`M0 0 Q${x * 0.28} ${y * 0.65 - 2} ${x} ${y}`}
              strokeWidth="1.1"
            />
            <circle {...trace(time + 0.32, 0.19)} cx={x} cy={y} r="1.25" />
          </g>
        );
      })}
    </>
  );
}

function buds(start: number) {
  return (
    <>
      <path
        {...trace(start, 0.6)}
        d="M0 0 Q-25-16-39-54 M-17-17 Q-43-23-55-12"
      />
      <path
        {...trace(start + 0.48, 0.58)}
        fill="var(--color-paper)"
        d="M-39-54 C-54-54-63-73-51-80 C-37-83-31-63-39-54Z M-55-12 C-69-15-79-3-73 4 C-62 12-53-1-55-12Z"
      />
      <path
        {...trace(start + 0.68, 0.42)}
        className="veins"
        d="M-39-54 Q-51-67-51-80 M-46-56 L-45-64-38-60 M-55-12 Q-68-9-73 4 M-58-7 L-65-8-62-12"
      />
    </>
  );
}

// Back flowers are drawn first so the petals in front hide the crossing stalks.
// Each flower has a local position, scale, direction and amount of foreshortening.
const clusters = [
  [
    [-39, -112, 0.82, -49, 0.7],
    [25, -148, 0.88, 24, 0.52],
    [69, -93, 0.74, 69, 0.4],
    [32, -36, 0.67, 123, 0.6],
    [-8, -77, 1.13, -21, 0.14],
  ],
  [
    [17, -151, 0.74, 34, 0.77],
    [-35, -115, 0.99, -44, 0.3],
    [51, -93, 0.88, 68, 0.48],
    [9, -62, 1.04, 6, 0.05],
  ],
  [
    [-24, -122, 0.87, -41, 0.46],
    [55, -117, 0.65, 55, 0.72],
    [-36, -46, 0.77, -118, 0.64],
    [14, -79, 1.03, 23, 0.22],
  ],
] as const;

function spray(
  [x, y, scale, angle]: readonly number[],
  index: number,
  scene: number,
) {
  const delay = [1.13, 1.29, 0.83][index];
  const side = (index + scene) % 2 ? -1 : 1;
  const flowers = clusters[index];
  return (
    <g
      key={index}
      className="bloom"
      transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale * side} ${scale})`}
    >
      {flowers.map(([cx, cy], i) => (
        <path
          key={i}
          {...trace(delay + i * 0.045, 0.64)}
          d={`M0 0 Q${cx * 0.2} ${cy * 0.75} ${cx} ${cy}`}
        />
      ))}
      <g transform="rotate(-21)">{buds(delay)}</g>
      {flowers.map(([cx, cy, size, turn, cup], i) => (
        <g
          key={i}
          transform={`translate(${cx} ${cy}) rotate(${turn + scene * 3}) scale(${size})`}
        >
          {blossom(delay + 0.43 + i * 0.105, cup)}
        </g>
      ))}
    </g>
  );
}

function branch(scene: number) {
  const [[x, y], [tx, ty], [rx, ry]] = arrangements[scene];
  return (
    <>
      <path
        className="stem"
        {...trace(0, 1.38)}
        fill="var(--color-paper)"
        d={`M612 625 Q553 581 523 551 L514 548 L470 507 Q401 471 356 424 L337 410 Q290 376 ${x} ${y} Q296 369 341 403 L362 416 Q421 470 474 496 L521 534 L529 536 Q567 572 612 604`}
      />
      <path
        {...trace(0.14, 1.12)}
        className="veins"
        d="M608 617 Q543 562 519 541 L474 503 M591 591 l-11-1 m1-6 -11-1 M566 587 l-4-15 m-1 10 -5-11 M544 563 l-10-4 M523 549 q7-4 3-11 M515 539 l-18-12 M481 508 Q419 478 370 433 M455 495 l-8-10 M406 464 l-9-12 M348 414 l-16-9"
      />
      <path
        {...trace(0.52, 0.97)}
        fill="var(--color-paper)"
        d={`M359 423 Q328 381 321 345 L318 328 Q313 298 ${tx} ${ty} Q319 299 324 327 L327 343 Q333 379 365 420Z`}
      />
      <path
        {...trace(0.36, 0.65)}
        fill="var(--color-paper)"
        d={`M468 501 Q453 478 ${rx} ${ry} Q457 472 476 501Z`}
      />
      <g transform="translate(355 420)">
        <path
          {...trace(0.85, 0.78)}
          d="M0 0 Q-31 41-83 62 M-24 25 Q-55 65-33 106 M-43 46 Q-64 68-67 101"
        />
        <g transform="rotate(-137)">{buds(0.96)}</g>
        <g transform="translate(-83 62) rotate(-129) scale(.71)">
          {blossom(1.49, 0.6)}
        </g>
        <g transform="translate(-33 106) rotate(161) scale(.62)">
          {blossom(1.63, 0.72)}
        </g>
        <g transform="translate(-67 101) rotate(-165) scale(.75)">
          {blossom(1.79, 0.34)}
        </g>
      </g>
      <g transform="translate(520 541) rotate(-146) scale(.85)">{buds(0.62)}</g>
    </>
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
      {branch(scene)}
      {arrangements[scene].map((joint, i) => spray(joint, i, scene))}
    </svg>
  );
}
