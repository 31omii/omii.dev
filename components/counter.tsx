"use client";
import { useState } from "react";
const prompts = [
  "You ask where the command starts.",
  "The model asks to read pyproject.toml.",
  "Python reads the file.",
  "The model gets the file contents.",
  "You get the entry point.",
];
export function Counter() {
  const [n, set] = useState(0);
  return (
    <div className="my-4 flex flex-wrap items-center gap-3 rounded-sm border border-zinc-200 bg-zinc-200/20 p-4 text-sm">
      <button
        className="rounded-sm border border-zinc-300 px-3 py-1 hover:border-zinc-500"
        onClick={() => set((n + 1) % prompts.length)}
      >
        next step
      </button>
      <span aria-live="polite">
        {n + 1} / {prompts.length} · {prompts[n]}
      </span>
    </div>
  );
}
