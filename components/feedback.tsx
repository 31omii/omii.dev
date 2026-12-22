"use client";
import { useState } from "react";
export function Feedback({ slug, email }: { slug: string; email: string }) {
  const [value, change] = useState(""),
    [status, set] = useState(""),
    [busy, send] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy || !value.trim()) return;
    send(true);
    set("");
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, message: value }),
      });
      if (res.ok) {
        set("thanks for writing!");
        change("");
      } else if (res.status === 503 && email) {
        window.location.href =
          "mailto:" +
          email +
          "?subject=" +
          encodeURIComponent(slug) +
          "&body=" +
          encodeURIComponent(value);
        set("send the draft in your email app.");
      } else if (res.status === 503) set("feedback is not configured yet.");
      else if (res.status === 429)
        set("please wait a minute before writing again.");
      else set("couldn’t send this. please try again.");
    } catch {
      set("connection lost. please try again.");
    } finally {
      send(false);
    }
  }
  return (
    <form onSubmit={submit}>
      <textarea
        aria-label="Article feedback"
        placeholder="you’re wrong about..."
        value={value}
        onChange={(e) => {
          change(e.target.value);
          set("");
        }}
        rows={3}
        maxLength={1500}
        required
        disabled={busy}
        className="w-full resize-none rounded-sm border border-zinc-300 bg-transparent px-3 py-2 text-sm text-zinc-800 placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none"
      />
      <button
        disabled={busy || !value.trim()}
        className="mt-3 rounded-sm border border-zinc-300 px-4 py-2 text-sm text-zinc-700 transition-colors enabled:hover:border-pen enabled:hover:text-pen disabled:cursor-not-allowed disabled:opacity-30"
      >
        {busy ? "sending…" : "fight me →"}
      </button>
      <span role="status" className="ml-3 text-xs">
        {status}
      </span>
    </form>
  );
}
