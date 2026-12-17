"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { animate, scenes } from "./flock";

function Formation({ index, still }: { index: number; still: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (ref.current) return animate(ref.current, scenes[index], still);
  }, [index, still]);
  return (
    <motion.canvas
      ref={ref}
      data-scene={scenes[index]}
      initial={{ opacity: still ? 1 : 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: still ? 0 : 1.05, ease: "easeInOut" }}
    />
  );
}

// Keep the sequence in the root layout so route changes never restart the intro.
export function NightSky() {
  const path = usePathname();
  const still = useReducedMotion();
  const [index, setIndex] = useState<number | null>(null);
  useEffect(() => {
    const key = "omii:sky";
    let previous = -1;
    try {
      const saved = sessionStorage.getItem(key);
      if (saved !== null && scenes[Number(saved)]) previous = Number(saved);
    } catch {
      /* Storage can be disabled in private windows. */
    }
    let frame = 0;
    function next() {
      previous =
        previous < 0
          ? Math.floor(Math.random() * scenes.length)
          : (previous + 1) % scenes.length;
      try {
        sessionStorage.setItem(key, String(previous));
      } catch {
        /* Continue in memory. */
      }
      setIndex(previous);
    }
    function visibility() {
      cancelAnimationFrame(frame);
      if (!document.hidden) frame = requestAnimationFrame(next);
    }
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  if (path !== "/" || index === null) return null;
  return (
    <div className="sky" aria-hidden="true">
      <AnimatePresence>
        <Formation key={index} index={index} still={!!still} />
      </AnimatePresence>
    </div>
  );
}
