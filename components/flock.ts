// All artwork uses the same coordinate system, independent of display density.
export const scenes = [
  "moonrise",
  "whale",
  "slipstream",
  "kestrel",
  "vortex",
] as const;
type Scene = (typeof scenes)[number];
type Bird = {
  x: number;
  y: number;
  size: number;
  tilt: number;
  alpha: number;
  phase: number;
};
const TAU = Math.PI * 2;
const outlines = {
  whale:
    "M52 297 Q47 255 111 218 Q176 174 268 214 Q314 222 351 219 L375 203 Q379 223 392 225 Q471 231 479 176 Q433 148 430 90 Q456 111 495 136 Q523 120 566 132 Q523 146 502 179 Q494 266 399 295 Q329 321 248 330 Q294 389 348 397 Q282 421 187 334 Q79 342 52 297Z",
  kestrel:
    "M263 306 Q193 300 138 245 L73 155 L40 101 Q60 108 110 166 L69 91 Q92 104 134 161 L106 97 Q133 117 160 165 L155 125 Q176 146 199 190 Q259 207 296 258 L334 248 Q363 210 404 246 L376 249 L348 273 Q414 255 474 270 Q505 260 547 260 L519 273 L579 275 L525 291 L577 302 L521 307 L570 330 L502 323 L541 349 Q464 335 430 328 Q366 343 321 316 L241 416 L179 370Z",
};

function randomStream(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

function formation(scene: Scene) {
  const random = randomStream(4165);
  const birds: Bird[] = [];
  function add(
    x: number,
    y: number,
    size: number,
    alpha: number,
    tilt = random() * 1.35 - 0.72,
  ) {
    birds.push({ x, y, size, alpha, tilt, phase: random() * TAU });
  }
  if (scene === "moonrise") {
    for (let i = 0; i < 178; i++) {
      const t = random();
      add(
        36 + t * 584,
        407 - 229 * t + 40 * Math.sin(t * 6.6) + (random() + random() - 1) * 76,
        1.3 + random() ** 4 * 6,
        0.24 + random() * 0.56,
      );
    }
    for (const [x, y, size] of [
      [120, 374, 9],
      [198, 335, 7],
      [289, 288, 7],
      [322, 265, 5],
      [345, 278, 3],
      [455, 199, 8],
      [524, 197, 5],
    ])
      add(x, y, size, 0.88);
  } else if (scene === "slipstream" || scene === "vortex") {
    for (let i = 0; i < 3200; i++) {
      const t = random(),
        spread = random() + random() + random() - 1.5;
      const size = 0.69 + random() ** 6 * 2.35,
        a = 0.14 + random() ** 2 * 0.64;
      if (scene === "slipstream") {
        const x = 15 + 636 * t + spread * 69 - 26 * Math.sin(t * 13);
        const y =
          438 -
          t * 323 +
          62 * Math.sin(7 * t) +
          spread * (21 + 121 * Math.sin(t * Math.PI) ** 2);
        add(x, y, size, a);
      } else {
        const angle = 10 * t + spread * 0.38;
        const radius = 31 + 243 * t + spread * (5 + 65 * t);
        add(
          314 + radius * Math.cos(angle),
          270 +
            0.83 * radius * Math.sin(angle) -
            radius * 0.23 * Math.cos(angle),
          size,
          a,
          angle + 1,
        );
      }
    }
  } else {
    // A flock fills the contour. A few strays loosen the edges.
    const ctx = document.createElement("canvas").getContext("2d")!;
    const mask = new Path2D(outlines[scene]);
    for (let i = 0; i < 15500; i++) {
      const x = random() * 600,
        y = 64 + random() * 365;
      if (!ctx.isPointInPath(mask, x, y)) continue;
      const scatter = 3 + random() ** 8 * 68;
      add(
        x + (random() - 0.5) * scatter,
        y + (random() - 0.5) * scatter,
        0.72 + random() ** 5 * 1.92,
        0.14 + random() * 0.5,
      );
    }
  }
  if (scene !== "moonrise") {
    for (let i = 0; i < 35; i++) {
      const anchor = birds[Math.floor(random() * birds.length)];
      add(
        anchor.x + random() * 120 - 60,
        anchor.y + random() * 120 - 60,
        2 + random() ** 2 * 6,
        0.52 + random() * 0.38,
      );
    }
  }
  return birds;
}

function moon(ctx: CanvasRenderingContext2D) {
  const random = randomStream(82);
  ctx.save();
  ctx.translate(319, 233);
  const light = ctx.createRadialGradient(0, 0, 86, 0, 0, 195);
  light.addColorStop(0, "#ffefc61a");
  light.addColorStop(1, "#ffefc600");
  ctx.fillStyle = light;
  ctx.fillRect(-200, -200, 400, 400);
  ctx.beginPath();
  ctx.arc(0, 0, 88, 0, TAU);
  ctx.clip();
  ctx.fillStyle = "#d2cfc1";
  ctx.fillRect(-88, -88, 176, 176);
  for (let i = 0; i < 800; i++) {
    const x = random() * 180 - 90,
      y = random() * 180 - 90;
    if (
      Math.cos(x * 0.07) + Math.sin(y * 0.09) + Math.sin(y * 0.05 + x * 0.08) >
      0.3
    )
      continue;
    ctx.fillStyle = "#564f4210";
    ctx.beginPath();
    ctx.arc(x, y, random() ** 2 * 14, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = "#3d372e17";
  for (let i = 0; i < 42000; i++)
    ctx.fillRect(random() * 180 - 90, random() * 180 - 90, 0.8, 0.8);
  ctx.restore();
}

export function animate(
  canvas: HTMLCanvasElement,
  scene: Scene,
  staticFrame: boolean,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const birds = formation(scene);
  const scale = Math.min(2, Math.max(1.25, window.devicePixelRatio));
  canvas.width = 600 * scale;
  canvas.height = 540 * scale;
  ctx.scale(scale, scale);
  // Cache the textured sky. Only the birds need to be animated.
  const sky = document.createElement("canvas");
  sky.width = canvas.width;
  sky.height = canvas.height;
  const bg = sky.getContext("2d")!;
  bg.scale(scale, scale);
  const random = randomStream(113);
  bg.fillStyle = "#ede9dc";
  for (let i = 0; i < 230; i++) {
    bg.globalAlpha = random() * 0.32;
    const size = random() ** 3 * 1.15 + 0.25;
    bg.fillRect(random() * 600, random() * 540, size, size);
  }
  bg.globalAlpha = 1;
  if (scene === "moonrise") moon(bg);
  let frame = 0,
    last = 0,
    time = 0,
    px = -999,
    py = -999;
  function move(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    if (px === -999) {
      cx = ((e.clientX - rect.left) * 600) / rect.width;
      cy = ((e.clientY - rect.top) * 540) / rect.height;
    }
    px = ((e.clientX - rect.left) * 600) / rect.width;
    py = ((e.clientY - rect.top) * 540) / rect.height;
  }
  function leave() {
    px = py = -999;
  }
  let response = 0,
    cx = px,
    cy = py;
  function draw() {
    if (!ctx) return;
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, 600, 540);
    ctx.drawImage(sky, 0, 0, 600, 540);
    if (px !== -999) {
      cx += (px - cx) * 0.14;
      cy += (py - cy) * 0.14;
    }
    response += ((px === -999 ? 0 : 1) - response) * 0.16;
    for (const bird of birds) {
      const { phase, size, alpha, tilt } = bird;
      const near = size > 3;
      const sway = near ? 12 : 3;
      let x = bird.x + sway * Math.sin(time * 0.34 + phase);
      let y =
        bird.y +
        sway * Math.cos(time * 0.54 + phase) +
        5 * Math.sin(time * 0.6 + x * 0.013);
      const dx = x - cx,
        dy = y - cy;
      const push = Math.max(0, 1 - (dx * dx + dy * dy) / 7000);
      x += dx * push * 0.74 * response;
      y += dy * push * 0.74 * response;
      const angle = tilt + 0.16 * Math.sin(phase + time);
      const flap = 0.27 + 0.35 * Math.sin(phase + time * (near ? 3.5 : 5.2));
      ctx.globalAlpha = alpha;
      ctx.fillStyle =
        scene === "moonrise" && (x - 319) ** 2 + (y - 233) ** 2 < 7744
          ? "#161718"
          : "#e6e5df";
      ctx.beginPath();
      if (near) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.scale(size, size);
        ctx.moveTo(-1, -flap);
        ctx.quadraticCurveTo(-0.37, -flap * 0.8, 0, 0.05);
        ctx.quadraticCurveTo(0.45, -flap, 1, -flap * 0.78);
        ctx.quadraticCurveTo(0.34, -flap * 0.47, 0.04, 0.26);
        ctx.lineTo(-0.04, 0.31);
        ctx.quadraticCurveTo(-0.4, -flap * 0.59, -1, -flap);
        ctx.restore();
      } else {
        ctx.moveTo(x - size, y - size * (angle + flap));
        ctx.lineTo(x, y);
        ctx.lineTo(x + size, y + size * (angle - flap));
        ctx.lineTo(x, y + 0.48 * size);
      }
      ctx.fill();
    }
  }
  function tick(now: number) {
    if (now - last >= 30) {
      time += Math.min(80, now - last) / 1000;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  draw();
  if (staticFrame) return;
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(tick);
  });
  observer.observe(canvas);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", leave);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerleave", leave);
  };
}
