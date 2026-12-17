"use client";
import { useState, useRef, useLayoutEffect } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { Story } from "@/data/profile";
type Props = {
  work: Story[];
  about: string[];
};
export function Curiosity({
  trigger,
  roles,
}: {
  trigger: string;
  roles: string;
}) {
  const [reveal, show] = useState(false);
  return (
    <>
      <button
        className="trigger"
        aria-expanded={reveal}
        onMouseEnter={() => show(true)}
        onMouseLeave={() => show(false)}
        onFocus={() => show(true)}
        onBlur={() => show(false)}
        onClick={() => show(true)}
        onKeyDown={(e) => {
          if (e.key === "Escape") show(false);
        }}
      >
        {trigger}
      </button>
      {!reveal && "."}
      {reveal && (
        <span className="reveal" aria-live="polite">
          {roles.split(" ").map((w, i) => (
            <span key={i} style={{ animationDelay: i * 45 + "ms" }}>
              {w}{" "}
            </span>
          ))}
        </span>
      )}
    </>
  );
}

export function HomeStory({ work, about }: Props) {
  const [active, setActive] = useState(-1);
  const [pinned, pin] = useState(-1);
  const reduced = useReducedMotion();
  const panels = useRef<HTMLDivElement>(null);
  const current = active < 0 ? pinned : active;
  useLayoutEffect(() => {
    const target = panels.current?.children[current + 1];
    if (!target) return;
    function resize() {
      if (panels.current && target)
        panels.current.style.height =
          target.getBoundingClientRect().height + "px";
    }
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(target);
    return () => observer.disconnect();
  }, [current]);
  function item(s: Story, i: number) {
    const props = {
      className: "story-link",
      "aria-controls": "story",
      onPointerEnter: (e: React.PointerEvent) => {
        if (e.pointerType !== "touch") setActive(i);
      },
      onPointerLeave: () => setActive(-1),
      onFocus: () => setActive(i),
      onBlur: () => {
        setActive(-1);
        pin(-1);
      },
      onKeyDown: (e: React.KeyboardEvent) => {
        if (e.key === "Escape") {
          pin(-1);
          setActive(-1);
        }
      },
      onClick: (e: React.MouseEvent) => {
        if (!s.href) {
          e.preventDefault();
          pin(pinned === i ? -1 : i);
          setActive(-1);
        }
      },
    };
    return s.href ? (
      <Link
        {...props}
        href={s.href}
        {...(s.href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {s.name}
      </Link>
    ) : (
      <button {...props} aria-pressed={pinned === i}>
        {s.name}
      </button>
    );
  }
  return (
    <>
      <div className="bio">
        {work.map((story, i) => (
          <p key={story.name}>
            {story.prefix} {item(story, i)}
            {story.suffix}
          </p>
        ))}
      </div>
      <div id="story" aria-live="polite">
        {current >= 0 && (
          <span className="story-meta">
            <b>{work[current].name}</b>
            {work[current].period}
          </span>
        )}
        <div ref={panels} className="story-panels grid">
          {[about, ...work.map((s) => s.paragraphs)].map((paragraphs, i) => (
            <motion.div
              key={i}
              aria-hidden={i !== current + 1}
              initial={false}
              animate={{ opacity: i === current + 1 ? 1 : 0 }}
              transition={{ duration: reduced ? 0 : 0.15, ease: "easeOut" }}
              className="min-w-0 self-start space-y-1 wrap-break-word [grid-area:1/1] aria-hidden:absolute aria-hidden:inset-x-0 aria-hidden:pointer-events-none aria-hidden:select-none"
            >
              {paragraphs.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
