"use client";
import { useState, useRef, useEffect, useLayoutEffect } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { Story } from "@/data/profile";
type Props = {
  work: Story[];
  projects: Story[];
  about: string[];
  interests: string;
};
function ProjectName({ name, index }: { name: string; index: number }) {
  const [expanded, setExpanded] = useState(index % 2 === 0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    let timer: number;
    function schedule() {
      timer = window.setTimeout(
        () => {
          setExpanded((value) => !value);
          schedule();
        },
        900 + Math.random() * 1550,
      );
    }
    schedule();
    return () => window.clearTimeout(timer);
  }, [reduced]);
  return (
    <span className="project-name" data-underline-expanded={expanded}>
      {name}
      <span aria-hidden="true" data-copy={name} className="glint" />
    </span>
  );
}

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

export function HomeStory({ work, projects, about, interests }: Props) {
  const [active, setActive] = useState(-1);
  const [pinned, pin] = useState(-1);
  const reduced = useReducedMotion();
  const panels = useRef<HTMLDivElement>(null);
  const stories = [...work, ...projects];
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
    const brand = i < work.length;
    const content = brand ? (
      s.name
    ) : (
      <ProjectName name={s.name} index={i - work.length} />
    );
    const props = {
      className: brand ? "story-link" : "story-link project-link",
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
        {content}
      </Link>
    ) : (
      <button {...props} aria-pressed={pinned === i}>
        {content}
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
        {projects.length > 0 && (
          <p>
            Two other projects are{" "}
            {projects.map((project, i) => (
              <span key={project.name}>
                {i > 0 && (i === projects.length - 1 ? " and " : ", ")}
                {item(project, work.length + i)}
              </span>
            ))}
            .
          </p>
        )}
        <p>{interests}</p>
      </div>
      <div id="story" aria-live="polite">
        {current >= 0 && (
          <span className="vertical">
            <b>{stories[current].name}</b>
            {stories[current].period}
          </span>
        )}
        <div ref={panels} className="story-panels grid">
          {[about, ...stories.map((s) => s.paragraphs)].map((paragraphs, i) => (
            <motion.div
              key={i}
              aria-hidden={i !== current + 1}
              initial={false}
              animate={{ opacity: i === current + 1 ? 1 : 0 }}
              transition={{ duration: reduced ? 0 : 0.15, ease: "easeOut" }}
              className="min-w-0 self-start space-y-2 wrap-break-word [grid-area:1/1] aria-hidden:absolute aria-hidden:inset-x-0 aria-hidden:pointer-events-none aria-hidden:select-none"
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
