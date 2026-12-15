"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import type { Collection } from "@/data/sketches";
function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      width="19"
      height="19"
      className={back ? "-rotate-90" : "rotate-90"}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 10h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function scrollToPrint(
  strip: HTMLElement,
  index: number,
  focus = false,
  instant = false,
) {
  const print = strip.children[index] as HTMLButtonElement | undefined;
  if (!print) return;
  if (focus) print.focus({ preventScroll: true });
  strip.scrollTo({
    top: print.offsetTop + (print.offsetHeight - strip.clientHeight) / 2,
    behavior:
      instant || matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
  });
}

function nearest(strip: HTMLElement) {
  const first = strip.children[0] as HTMLElement,
    second = strip.children[1] as HTMLElement;
  if (!second) return 0;
  return Math.max(
    0,
    Math.min(
      strip.children.length - 1,
      Math.round(strip.scrollTop / (second.offsetTop - first.offsetTop)),
    ),
  );
}
function browse(strip: HTMLElement, direction: number, keyboard = false) {
  const focused = Array.from(strip.children).findIndex(
    (el) => el === document.activeElement,
  );
  const start = keyboard && focused >= 0 ? focused : nearest(strip);
  scrollToPrint(
    strip,
    Math.max(0, Math.min(strip.children.length - 1, start + direction)),
    keyboard,
  );
}

export function Gallery({ group }: { group: Collection }) {
  const { works } = group;
  const [selected, setSelected] = useState<number | null>(null);
  const stripRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const touch = useRef<number | null>(null);
  const item = selected === null ? null : works[selected];
  function open(n: number) {
    setSelected(n);
    history.replaceState(history.state, "", "#" + (n + 1));
    if (!modal.current?.open) modal.current?.showModal();
  }
  function move(d: number) {
    if (selected !== null) open((selected + d + works.length) % works.length);
  }
  useEffect(() => {
    function jump() {
      const n = Number(location.hash.slice(1)) - 1;
      if (Number.isInteger(n) && n >= 0 && n < works.length) open(n);
    }
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, [works.length]);
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    let idle: number;
    function sync() {
      if (!strip) return;
      setActive(nearest(strip));
    }
    function scrolling() {
      sync();
      if (!strip) return;
      strip.dataset.scrolling = "true";
      clearTimeout(idle);
      idle = window.setTimeout(() => {
        delete strip.dataset.scrolling;
      }, 240);
    }
    function onKey(event: KeyboardEvent) {
      if (
        !strip ||
        modal.current?.open ||
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.isComposing
      )
        return;
      const target = event.target as HTMLElement;
      if (
        target.isContentEditable ||
        target.closest("input,textarea,select,[role=textbox]")
      )
        return;
      const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
      if (forward || event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        browse(strip, forward ? 1 : -1, true);
      } else if (
        strip.contains(target) &&
        (event.key === "Home" || event.key === "End")
      ) {
        event.preventDefault();
        scrollToPrint(
          strip,
          event.key === "Home" ? 0 : strip.children.length - 1,
          true,
        );
      }
    }
    function releasePrint() {
      const focused = document.activeElement;
      if (focused instanceof HTMLButtonElement && strip?.contains(focused))
        focused.blur();
    }
    // Native snap scrolling can discard a short wheel tick between large prints.
    // Accumulate fine trackpad input and give each move time to settle.
    let sum = 0,
      lastEvent = -Infinity,
      lastMove = -Infinity;
    function wheel(event: WheelEvent) {
      if (
        !strip ||
        event.ctrlKey ||
        event.shiftKey ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX)
      )
        return;
      event.preventDefault();
      releasePrint();
      const time = event.timeStamp;
      if (time - lastEvent > 160 || sum * event.deltaY < 0) sum = 0;
      lastEvent = time;
      sum +=
        event.deltaY *
        (event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? strip.clientHeight
            : 1);
      if (Math.abs(sum) < 32 || time - lastMove < 340) return;
      lastMove = time;
      browse(strip, Math.sign(sum));
      sum = 0;
    }
    const resize = new ResizeObserver(sync);
    resize.observe(strip);
    strip.addEventListener("scroll", scrolling, { passive: true });
    strip.addEventListener("pointerdown", releasePrint);
    strip.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      resize.disconnect();
      clearTimeout(idle);
      strip.removeEventListener("scroll", scrolling);
      strip.removeEventListener("pointerdown", releasePrint);
      strip.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  return (
    <div className="sketch-gallery">
      <div className="collection-heading">
        <Link
          className="text-zinc-500 hover:text-black"
          href={"/sketches#" + group.id}
        >
          ← all sketches
        </Link>
        <div className="mt-3 flex items-center justify-between gap-2">
          <h1 className="text-2xl font-medium tracking-tight">{group.title}</h1>
          <div className="sketch-controls">
            <button
              aria-label="Scroll sketches up"
              aria-controls="drawings"
              disabled={active === 0}
              onClick={() => stripRef.current && browse(stripRef.current, -1)}
            >
              <Arrow back />
            </button>
            <button
              aria-label="Scroll sketches down"
              aria-controls="drawings"
              disabled={active === works.length - 1}
              onClick={() => stripRef.current && browse(stripRef.current, 1)}
            >
              <Arrow />
            </button>
          </div>
        </div>
      </div>
      <div className="sketch-window">
        <section
          ref={stripRef}
          id="drawings"
          className="sketch-strip"
          aria-label={group.title}
        >
          {works.map((piece, c) => (
            <button
              key={piece.src}
              data-current={c === active}
              aria-haspopup="dialog"
              onClick={() => open(c)}
            >
              <Image
                width={900}
                height={1100}
                alt={piece.alt}
                src={piece.src}
                sizes="(max-width:720px) 92vw, 672px"
                loading={c < 3 ? "eager" : "lazy"}
              />
            </button>
          ))}
        </section>
        <div className="sketch-ambient" aria-hidden>
          <Image fill sizes="240px" alt="" src={works[active].src} />
        </div>
      </div>
      <dialog
        ref={modal}
        aria-label="Drawing viewer"
        className="m-auto w-fit max-w-full bg-transparent text-white backdrop:bg-[#0e0d0ccc] backdrop:backdrop-blur-xl"
        onClose={() => {
          if (stripRef.current && selected !== null)
            scrollToPrint(stripRef.current, selected, true, true);
          setSelected(null);
          if (location.hash)
            history.replaceState(history.state, "", location.pathname);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
        onKeyDown={(e) => {
          if (
            ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)
          ) {
            e.preventDefault();
            move(e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1);
          }
        }}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current !== null) {
            const d = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(d) > 52) move(d > 0 ? -1 : 1);
          }
          touch.current = null;
        }}
      >
        <div className="mx-auto flex w-[min(92vw,850px)] items-center justify-between py-3 text-sm">
          <span aria-live="polite">
            {group.title} &nbsp; {selected === null ? 0 : selected + 1} /{" "}
            {works.length}
          </span>
          <div className="flex gap-4 sm:gap-6">
            <button aria-label="Previous drawing" onClick={() => move(-1)}>
              ←
            </button>
            <button aria-label="Next drawing" onClick={() => move(1)}>
              →
            </button>
            <button onClick={() => modal.current?.close()}>close ×</button>
          </div>
        </div>
        <div className="relative h-[min(calc(100dvh-5rem),1050px)]">
          {item && (
            <Image
              unoptimized
              fill
              className="object-contain"
              alt={item.alt}
              src={item.src}
            />
          )}
        </div>
      </dialog>
    </div>
  );
}
