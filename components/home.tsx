"use client";
import { useState, useRef, useEffect, useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { Story } from "@/data/profile";
import type { Drawing } from "@/data/sketches";
type Props = {
  work: Story[];
  projects: Story[];
  intro: string;
  trigger: string;
  roles: string;
  sketchIntro: string;
  sketchOutro: string;
  ig: string;
  igLabel: string;
  igNote: string;
  projectsIntro: string;
  about: string[];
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

export function HomeStory({
  work,
  projects,
  intro,
  trigger,
  roles,
  sketchIntro,
  sketchOutro,
  ig,
  igLabel,
  igNote,
  projectsIntro,
  about,
}: Props) {
  const [active, setActive] = useState(-1),
    [reveal, show] = useState(false);
  const [pinned, pin] = useState(-1);
  const reduced = useReducedMotion();
  const panels = useRef<HTMLDivElement>(null),
    line = useRef<HTMLSpanElement>(null);
  const stories = [...work, ...projects];
  const current = active < 0 ? pinned : active;
  useLayoutEffect(() => {
    const target = panels.current?.children[current + 1];
    if (!target) return;
    function resize() {
      if (line.current && target)
        line.current.style.height =
          target.getBoundingClientRect().height + "px";
    }
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(target);
    return () => observer.disconnect();
  }, [current]);
  function item(s: Story, i: number) {
    const brand = i < work.length;
    const content = (
      <>
        {brand && (
          <svg
            className="mr-1 inline-block align-[-.18em]"
            width="15"
            height="15"
            viewBox="0 0 16 16"
            aria-hidden
          >
            {i === 0 ? (
              <path
                d="m1 12 2-5 6-6 5 5-6 6-6 2zm3-4 4 3m0-8 4 4"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.6"
              />
            ) : i === 1 ? (
              <>
                <circle cx="8" cy="8" r="8" fill="currentColor" />
                <path d="M4 11Q4 4 12 4Q11 12 4 11" fill="white" />
              </>
            ) : (
              <circle
                cx="8"
                cy="8"
                r="5.5"
                strokeWidth="3"
                stroke="currentColor"
                fill="none"
              />
            )}
          </svg>
        )}
        {brand ? s.name : <ProjectName name={s.name} index={i - work.length} />}
      </>
    );
    const props = {
      className:
        "story-link transition-colors duration-200 " +
        (brand
          ? [
              "text-orange-700 hover:text-orange-800",
              "text-emerald-700 hover:text-emerald-800",
              "text-rose-700 hover:text-rose-800",
            ][i % 3]
          : "project-link"),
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
      <p className="mb-3">
        {intro}{" "}
        <button
          className="underline underline-offset-3 transition-colors hover:text-zinc-700"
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
        {reveal && (
          <span className="reveal" aria-live="polite">
            {roles.split(" ").map((w, i) => (
              <span key={i} style={{ animationDelay: i * 45 + "ms" }}>
                {w}{" "}
              </span>
            ))}
          </span>
        )}
      </p>
      <div className="mt-[3px] mb-8 space-y-3">
        {work.map((s, i) => (
          <p key={i}>
            {s.prefix} {item(s, i)}
            {s.suffix && " " + s.suffix}
          </p>
        ))}
        <p>
          {sketchIntro}{" "}
          <Link
            href="/sketches"
            className="underline underline-offset-3 hover:text-zinc-950"
          >
            sketches
          </Link>{" "}
          {sketchOutro}
        </p>
        {igNote && (
          <p>
            <a
              href={ig || undefined}
              className="text-zinc-700 transition-colors hover:text-rose-700"
            >
              <svg
                width="14"
                height="14"
                className="mr-1 inline-block align-[-.125em]"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                aria-hidden
              >
                <rect x="2" y="2" width="12" height="12" rx="3" />
                <circle cx="8" cy="8" r="3" />
                <circle cx="11.5" cy="4.5" r=".5" />
              </svg>
              {igLabel}
            </a>{" "}
            {igNote}
          </p>
        )}
        {projects.length > 0 && (
          <p>
            {projectsIntro}{" "}
            {projects.map((s, i) => (
              <span key={s.name} className="whitespace-nowrap">
                {item(s, work.length + i)}
                {i === projects.length - 1
                  ? "."
                  : i === projects.length - 2
                    ? " and "
                    : ", "}
              </span>
            ))}
          </p>
        )}
      </div>
      <div id="story" className="relative pl-4" aria-live="polite">
        <span
          ref={line}
          className="rule absolute top-0 left-0 border-l-2 border-zinc-300"
        />
        {current >= 0 && (
          <span className="vertical">
            <b>{stories[current].name}</b>
            {stories[current].period}
          </span>
        )}
        <div ref={panels} className="grid pb-5">
          {[about, ...stories.map((s) => s.paragraphs)].map((paragraphs, i) => (
            <motion.div
              key={i}
              aria-hidden={i !== current + 1}
              initial={false}
              animate={{ opacity: i === current + 1 ? 1 : 0 }}
              transition={{ duration: reduced ? 0 : 0.15, ease: "easeOut" }}
              className="min-w-0 self-start space-y-4 wrap-break-word leading-relaxed [grid-area:1/1] aria-hidden:pointer-events-none aria-hidden:select-none"
            >
              {paragraphs.map((p, j) => (
                <p
                  key={j}
                  className={
                    !i && j === paragraphs.length - 1
                      ? "text-xs leading-relaxed sm:text-sm sm:leading-relaxed"
                      : ""
                  }
                >
                  {p}
                </p>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}

export function Photos({ sets }: { sets: Drawing[][] }) {
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || sets.length < 2) return;
    const timer = setInterval(() => setStep((t) => t + 1), 3500);
    return () => clearInterval(timer);
  }, [sets.length, reduced]);

  if (!sets.length) return null;
  const current = step % sets.length;
  // Keep the outgoing set for the crossfade and preload only the next set.
  const indices = new Set([current, (step + 1) % sets.length]);
  if (step) indices.add((step - 1) % sets.length);
  return (
    <div className="mt-2 grid grid-cols-3 gap-2 pl-4">
      {sets[current].map((drawing, i) => (
        <div
          key={i}
          data-perch={"photo-" + i}
          className="relative aspect-square overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100"
        >
          <Link
            className="absolute inset-0 z-10"
            href={drawing.href}
            aria-label={"View " + drawing.alt}
          />
          {Array.from(indices, (index) => {
            const { src, alt } = sets[index][i];
            const visible = index === current;
            return (
              <Image
                key={src}
                src={src}
                alt={alt}
                fill
                sizes="(max-width:560px) 29vw,160px"
                aria-hidden={!visible}
                loading={visible ? "eager" : "lazy"}
                className={
                  "object-cover transition-[opacity,transform] duration-700 ease-in-out " +
                  (visible ? "scale-100 opacity-100" : "scale-105 opacity-0")
                }
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
