"use client";

import { useEffect, useRef } from "react";

export function Lines() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = matchMedia("(min-width: 640px)");
    let width = 0,
      height = 0,
      frame = 0;
    let targetX = 0,
      targetY = 22.5;
    let followX = targetX,
      followY = targetY;
    let skew = targetX,
      density = 39;

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      // All curves share a 50-segment arch. The pointer skews its peak
      // horizontally and changes the spacing of the strands vertically.
      const arch = Array.from({ length: 51 }, (_, j) => {
        const t = j / 50;
        const h = 3.05 * t ** (0.7 + skew) * (1 - t) ** (0.7 - skew);
        return { x: 1.5 - 2 * t, y: h - 0.6 + 0.1 * t, spread: t - h / 6.1 };
      });
      for (let i = 0; i <= Math.floor(density) + 1; i++) {
        const weight = (i / density) ** 2;
        ctx.beginPath();
        for (const point of arch) {
          const d = point.spread * weight;
          ctx.lineTo((point.x + d) * width, (point.y + 3 * d) * height);
        }
        ctx.stroke();
      }
    }

    function update() {
      frame = 0;
      followX += (targetX - followX) * 0.05;
      followY += (targetY - followY) * 0.1;
      skew += (followX - skew) * 0.05;
      density += (followY - density) * 0.1;
      const still =
        Math.abs(targetX - skew) < 0.00001 &&
        Math.abs(targetY - density) < 0.001 &&
        Math.abs(targetX - followX) < 0.00001 &&
        Math.abs(targetY - followY) < 0.001;
      if (still) {
        skew = targetX;
        density = targetY;
      }
      draw();
      if (!still) frame = requestAnimationFrame(update);
    }
    function move(event: PointerEvent) {
      if (!desktop.matches || reduced.matches || event.pointerType === "touch")
        return;
      targetX = 0.28 * (Math.min(1, Math.max(0, event.clientX / width)) - 0.5);
      targetY = 1 + 43 * Math.min(1, Math.max(0, event.clientY / height));
      if (!frame) frame = requestAnimationFrame(update);
    }
    function resize() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!desktop.matches || !ctx || !canvas) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const scale = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.strokeStyle = getComputedStyle(canvas).color;
      if (reduced.matches) {
        skew = followX = targetX = 0;
        density = followY = targetY = 22.5;
        draw();
      } else update();
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    reduced.addEventListener("change", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      reduced.removeEventListener("change", resize);
    };
  }, []);
  return (
    <canvas
      aria-hidden="true"
      ref={ref}
      className="waves pointer-events-none fixed inset-0 hidden size-full text-pen opacity-10 sm:block"
    />
  );
}
