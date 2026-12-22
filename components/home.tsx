"use client";
import { useState, useRef, useLayoutEffect, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Story } from "@/data/profile";
type Props = {
  work: Story[];
  shorts?: Story[];
  about?: string[];
};
type Trigger = {
  label: string;
  text: string;
};
export function Curiosity({
  intro,
  triggers,
}: {
  intro: string;
  triggers: Trigger[];
}) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(-1);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (leaveTimer.current) clearTimeout(leaveTimer.current);
    },
    [],
  );
  function cancelLeave() {
    if (leaveTimer.current) {
      clearTimeout(leaveTimer.current);
      leaveTimer.current = null;
    }
  }
  function open(i: number) {
    cancelLeave();
    setActive(i);
  }
  function scheduleClose() {
    cancelLeave();
    leaveTimer.current = setTimeout(() => {
      setActive(-1);
    }, 180);
  }
  function close() {
    cancelLeave();
    setActive(-1);
  }
  const text = active >= 0 ? triggers[active].text : "";
  const ease = [0.22, 0.61, 0.36, 1] as const;
  return (
    <>
      {intro}{" "}
      {triggers.map((t, i) => (
        <span key={t.label}>
          {i > 0 && " and "}
          <button
            className="trigger"
            aria-expanded={active === i}
            onPointerEnter={(e) => {
              if (e.pointerType !== "touch") open(i);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType !== "touch") scheduleClose();
            }}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) open(i);
            }}
            onBlur={close}
            onClick={() => open(active === i ? -1 : i)}
            onKeyDown={(e) => {
              if (e.key === "Escape") close();
            }}
          >
            {t.label}
          </button>
        </span>
      ))}
      {"."}
      <AnimatePresence initial={false}>
        {active >= 0 && text && (
          <motion.span
            className="reveal"
            aria-live="polite"
            style={{ overflow: "hidden" }}
            initial={{ height: 0, opacity: 0, y: reduced ? 0 : -4 }}
            animate={{
              height: "auto",
              opacity: 1,
              y: 0,
              transition: { duration: reduced ? 0 : 1.5, ease },
            }}
            exit={{
              height: 0,
              opacity: 0,
              y: reduced ? 0 : -4,
              transition: { duration: reduced ? 0 : 0.9, ease },
            }}
          >
            {text.split(" ").map((w, i) => {
              const delay = Math.min(i * 45, 500);
              return (
                <span
                  key={`${active}-${i}`}
                  style={{
                    animationDelay: delay + "ms",
                    animationDuration: 1500 - delay + "ms",
                  }}
                >
                  {w}{" "}
                </span>
              );
            })}
          </motion.span>
        )}
      </AnimatePresence>
    </>
  );
}

export function HomeStory({ work, shorts = [], about = [] }: Props) {
  const [active, setActive] = useState(-1);
  const [pinned, pin] = useState(-1);
  const reduced = useReducedMotion();
  const panels = useRef<HTMLDivElement>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (leaveTimer.current) clearTimeout(leaveTimer.current);
    },
    [],
  );
  const current = active < 0 ? pinned : active;
  const stories = [...work, ...shorts];
  const ease = [0.22, 0.61, 0.36, 1] as const;
  function enter(i: number) {
    if (leaveTimer.current) {
      clearTimeout(leaveTimer.current);
      leaveTimer.current = null;
    }
    setActive(i);
  }
  function leave() {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    leaveTimer.current = setTimeout(() => {
      setActive(-1);
    }, 200);
  }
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
      "data-active": current === i || undefined,
      "aria-controls": "story",
      onPointerEnter: (e: React.PointerEvent) => {
        if (e.pointerType !== "touch") enter(i);
      },
      onPointerLeave: (e: React.PointerEvent) => {
        if (e.pointerType !== "touch") leave();
      },
      onFocus: () => enter(i),
      onBlur: () => {
        if (leaveTimer.current) clearTimeout(leaveTimer.current);
        setActive(-1);
        pin(-1);
      },
      onKeyDown: (e: React.KeyboardEvent) => {
        if (e.key === "Escape") {
          if (leaveTimer.current) clearTimeout(leaveTimer.current);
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
        {shorts.length > 0 && (
          <p>
            {shorts.map((story, i) => (
              <span key={story.name}>
                {i > 0 && " "}
                {story.prefix} {item(story, work.length + i)}
                {story.suffix}
              </span>
            ))}
          </p>
        )}
      </div>
      <div id="story" aria-live="polite">
        <div ref={panels} className="story-panels grid">
          {[about, ...stories.map((s) => s.paragraphs)].map((paragraphs, i) => (
            <motion.div
              key={i}
              aria-hidden={i !== current + 1}
              initial={false}
              animate={{
                opacity: i === current + 1 ? 1 : 0,
                filter: reduced
                  ? "none"
                  : i === current + 1
                    ? "blur(0px)"
                    : "blur(5px)",
              }}
              transition={{ duration: reduced ? 0 : 1.5, ease }}
              className="min-w-0 self-start space-y-1 wrap-break-word [grid-area:1/1] aria-hidden:absolute aria-hidden:inset-x-0 aria-hidden:pointer-events-none aria-hidden:select-none"
            >
              {i > 0 && (
                <span className="story-meta">
                  <b>{stories[i - 1].name}</b>
                  {stories[i - 1].period}
                </span>
              )}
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
