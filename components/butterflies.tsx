"use client";
import { useEffect, useRef } from "react";

const between = (a: number, b: number) => a + Math.random() * (b - a);

function entrance(index: number) {
  const edge = Math.floor(Math.random() * 3);
  const offset = index === 1 ? 32 : 33;
  const x =
    edge === 0
      ? -offset
      : edge === 1
        ? innerWidth + offset
        : between(0.14, 0.86) * innerWidth;
  const y = edge === 2 ? -offset : between(0.13, 0.76) * innerHeight;
  // Start outside the viewport and fly in on a long, straight approach.
  const targetX =
    innerWidth *
    (edge === 0
      ? between(0.32, 0.85)
      : edge === 1
        ? between(0.15, 0.68)
        : between(0.1, 0.9));
  const targetY = innerHeight * between(0.12, 0.9);
  const heading = Math.atan2(targetY - y, targetX - x);
  return {
    x,
    y,
    targetX,
    targetY,
    heading,
    direction: Math.cos(heading) < 0 ? -1 : 1,
    delay: [between(0.5, 1.75), between(1.4, 3), between(2.45, 3.9)][index],
    speed: index === 1 ? between(46, 53) : between(51, 60),
  };
}

const palette = [
  {
    id: "yellow",
    light: "#fff8dc",
    mid: "#ffda55",
    dark: "#da8b18",
    vein: "#995119",
    body: "#4e2c1c",
  },
  {
    id: "blue",
    light: "#fff9f4",
    mid: "#bddbf6",
    dark: "#5f92c6",
    vein: "#294c76",
    body: "#282534",
  },
  {
    id: "coral",
    light: "#fff3d9",
    mid: "#ff8466",
    dark: "#eb4621",
    vein: "#99240e",
    body: "#432415",
  },
];
const cycles = [620, 680, 650];
type Colors = (typeof palette)[number];
function Butterfly({ color: c }: { color: Colors }) {
  const paint = "url(#wash-" + c.id + ")";
  const wing = "plume-" + c.id;
  return (
    <svg
      width="42"
      height="42"
      viewBox="-125 -125 250 250"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <radialGradient id={"wash-" + c.id} cx=".77" cy=".75" r=".82">
          <stop stopColor={c.dark} />
          <stop offset=".42" stopColor={c.mid} />
          <stop offset=".73" stopColor={c.mid} />
          <stop offset="1" stopColor={c.light} />
        </radialGradient>
        <g id={wing} stroke={c.vein} strokeWidth="1.25">
          <path
            fill={paint}
            d="M1 2Q-32 0-53-13C-65-21-65-39-65-53Q-68-90-58-89C-41-87-12-50-6-30Q-1-20 1 2Z"
          />
          <path
            stroke={c.light}
            strokeWidth="5"
            d="M-53-16Q-62-30-62-48T-59-85Q-51-88-38-70"
            opacity=".78"
          />
          <path
            opacity=".46"
            d="M0 0Q-14-14-53-19M-1 0Q-22-28-49-39L-58-47M-1 0Q-10-29-40-61L-49-73M-3-5Q-10-34-24-50M-55-24Q-48-31-50-39Q-35-38-41-61Q-31-56-27-63M-49-39L-55-58"
          />
          <path
            d="M-48-25Q-45-34-37-31L-13-9ZM-39-52Q-34-55-29-47L-12-20Z"
            stroke="none"
            fill={c.light}
            opacity=".42"
          />
          <g
            fill={c.vein}
            stroke="none"
            opacity={c.id === "coral" ? 0.9 : 0.66}
          >
            {[
              [-56, -79, 3.5],
              [-58, -68, 2.9],
              [-59, -58, 2.1],
              [-58, -48, 2.4],
              [-56, -38, 2],
              [-55, -29, 1.6],
              [-49, -68, 3],
              [-41, -64, 2.7],
            ].map(([x, y, r]) => (
              <ellipse key={x + "w" + y} cx={x} cy={y} rx={r} ry={r * 1.28} />
            ))}
            {c.id !== "yellow" && (
              <path d="M-45-72q-12 5 4 17q10-2-4-17M-33-48q-6 8 12 16q0-15-12-16" />
            )}
          </g>
        </g>
      </defs>
      <g className="facing">
        <g transform="translate(8 31)">
          <g className="far-wing">
            <use href={"#" + wing} />
          </g>
          <g id={"lower-" + c.id} className="hind-wing" stroke={c.vein}>
            <path
              d="M2 0Q-19 34-43 29C-62 25-71-6-57-16Q-44-24 2 0Z"
              fill={paint}
              strokeWidth="1.3"
            />
            <path
              d="M0 0L-50 18M0 0L-37 27M0 0L-56 6M0 0L-58-8M-47 18Q-39 9-48 5Q-41 1-51-9"
              opacity=".46"
            />
            <path
              d="M-49-16Q-70-3-48 21Q-39 31-26 23"
              strokeWidth="5"
              stroke={c.light}
              opacity=".82"
            />
            <g fill={c.dark} strokeWidth=".35">
              {[
                [-54, -9],
                [-56, -1],
                [-54, 8],
                [-49, 15],
                [-42, 21],
                [-34, 24],
              ].map(([x, y]) => (
                <circle key={y} cx={x} cy={y} r="2.35" />
              ))}
            </g>
          </g>
          <g className="return-wing">
            <use href={"#lower-" + c.id} />
          </g>
          <g className="near-wing">
            <use href={"#" + wing} />
          </g>
          <g className="thorax" stroke={c.body} fill={c.body}>
            <path d="M-1-2Q-24 28-18 31Q-12 34 6 0Z" />
            <path
              d="M3-1L2 12 -1 22M-3 3L-6 14 -7 28M5 0L6 11 5 19"
              strokeWidth="1.2"
              fill="none"
            />
            <ellipse rx="7" ry="12" transform="rotate(26)" />
            <circle cx="6" cy="-8" r="7" />
            <circle cx="9" cy="-9" r="3" fill="#1e1717" />
            <path
              d="M7-15Q17-29 33-36M4-15Q5-32 18-47"
              fill="none"
              strokeWidth="1.4"
            />
            <path
              d="M-15 22l4 2M-12 15l5 3M-9 9l5 2M-3-1l3 4"
              stroke={c.light}
              strokeWidth="2"
              opacity=".36"
            />
            <path d="M32-36l4-3M17-46l2-4" strokeWidth="3" stroke={c.dark} />
            <circle cx="10" cy="-10" r="1.4" fill="#fff" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  );
}
export function Butterflies() {
  const garden = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = garden.current;
    if (!root) return;
    const disabled = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      previous = 0;
    const flights = Array.from(root.children, (node, index) => ({
      node: node as HTMLDivElement,
      ...entrance(index),
      perch: null as HTMLElement | null,
      landingOffset: 0,
      rest: 0,
      turn: 0,
      rise: 0,
      age: 0,
      leg: 0,
    }));
    type Flight = (typeof flights)[number];
    function chooseTarget(f: Flight) {
      f.leg++;
      f.perch = null;
      const spots = Array.from(
        document.querySelectorAll<HTMLElement>("[data-perch]"),
      ).filter((el) => {
        const r = el.getBoundingClientRect();
        return (
          r.top > 74 &&
          r.top < innerHeight - 10 &&
          r.width > 0 &&
          Math.hypot(r.left + r.width / 2 - f.x, r.top - f.y) > 95 &&
          !flights.some((other) => other.perch === el)
        );
      });
      if (spots.length && f.leg % 3 === 1) {
        f.perch = spots[Math.floor(Math.random() * spots.length)];
        f.landingOffset = between(0.15, 0.85);
        const rect = f.perch.getBoundingClientRect();
        f.targetX = rect.left + rect.width * f.landingOffset;
        f.targetY = rect.top - 10;
      } else {
        f.targetX = innerWidth * between(0.08, 0.92);
        f.targetY = innerHeight * between(0.09, 0.92);
      }
      const dx = f.targetX - f.x,
        dy = f.targetY - f.y;
      if (Math.abs(dx) > 12 && dx * f.direction < 0) {
        f.turn = 0.72;
        f.direction *= -1;
      }
      f.heading = Math.atan2(dy, dx);
    }
    const scare = (e: PointerEvent) => {
      for (const f of flights)
        if (f.rest && Math.hypot(e.clientX - f.x, e.clientY - f.y) < 48)
          f.rest = 0.001;
    };
    const curtain = document.querySelector<HTMLElement>(".curtain");
    function tick(now: number) {
      const dt = previous ? Math.min(0.08, (now - previous) / 1000) : 0;
      previous = now;
      frame = requestAnimationFrame(tick);
      if (curtain && !curtain.hidden) return;
      for (const [i, f] of flights.entries()) {
        if ((f.delay -= dt) > 0) continue;
        f.age += dt;
        if (f.age < 0.6)
          f.node.style.opacity = String(Math.min(1, f.age / 0.42));
        if (f.perch) {
          const r = f.perch.getBoundingClientRect();
          const x = r.left + r.width * f.landingOffset,
            y = r.top - 10;
          if (
            !f.perch.isConnected ||
            r.top < 74 ||
            y > innerHeight ||
            (f.rest && Math.hypot(f.x - x, f.y - y) > 14)
          ) {
            f.rest = 0;
            chooseTarget(f);
          } else {
            f.targetX = x;
            f.targetY = y;
          }
        }
        f.rise = Math.max(0, f.rise - dt);
        if (f.turn > 0) {
          f.turn = Math.max(0, f.turn - dt);
        } else if (f.rest > 0) {
          f.x = f.targetX;
          f.y = f.targetY;
          f.rest = Math.max(0, f.rest - dt);
          if (!f.rest) {
            chooseTarget(f);
            f.rise = 0.85;
            f.heading = -Math.PI / 2 + f.direction * 0.45;
          }
        } else {
          const dx = f.targetX - f.x,
            dy = f.targetY - f.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 1.25) {
            if (f.perch) f.rest = between(3.5, 7);
            else chooseTarget(f);
          } else {
            const angle = Math.atan2(dy, dx) - f.heading;
            const error = Math.atan2(Math.sin(angle), Math.cos(angle));
            const steer = dt * (f.rise ? 2 : 3.5);
            f.heading += Math.max(-steer, Math.min(steer, error));
            const step = Math.min(
              distance,
              dt * (f.speed + f.rise * 25) * Math.max(0.25, Math.cos(error)),
            );
            f.x += Math.cos(f.heading) * step;
            f.y += Math.sin(f.heading) * step;
          }
        }
        const state = f.turn
          ? "turning"
          : f.rest
            ? "resting"
            : f.rise
              ? "taking-off"
              : "flying";
        if (f.node.dataset.state !== state) {
          f.node.dataset.state = state;
          f.node.dataset.facing = String(f.direction);
          f.node.style.setProperty(
            "--cycle",
            cycles[i] * (f.rest ? 3.8 : f.rise ? 0.82 : 1) + "ms",
          );
        }
        const tilt =
          f.rest || f.turn
            ? 0
            : f.direction *
              Math.max(-18, Math.min(18, Math.sin(f.heading) * 58));
        f.node.style.transform =
          "translate3d(" + f.x + "px," + f.y + "px,0) rotate(" + tilt + "deg)";
      }
    }
    function reset() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (!disabled.matches) frame = requestAnimationFrame(tick);
    }
    reset();
    disabled.addEventListener("change", reset);
    window.addEventListener("pointermove", scare);
    return () => {
      cancelAnimationFrame(frame);
      disabled.removeEventListener("change", reset);
      window.removeEventListener("pointermove", scare);
    };
  }, []);
  return (
    <div
      ref={garden}
      aria-hidden
      className="garden pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {palette.map((color) => (
        <div className="flight" key={color.id} data-butterfly={color.id}>
          <Butterfly color={color} />
        </div>
      ))}
    </div>
  );
}
