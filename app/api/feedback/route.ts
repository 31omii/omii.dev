import { posts } from "@/lib/posts";
import { appendFile, mkdir } from "node:fs/promises";
import { siteUrl } from "@/lib/site";
const limits = new Map<string, number[]>();
function limited(key: string) {
  const now = Date.now(),
    cut = now - 60000;
  if (limits.size > 1000)
    for (const [k, v] of limits) if (v.at(-1)! < cut) limits.delete(k);
  const recent = (limits.get(key) || []).filter((t) => t > cut);
  if (recent.length >= 5 || limits.size > 5000) return true;
  limits.set(key, [...recent, now]);
  return false;
}
const fail = (status: number) => Response.json({ ok: false }, { status });
export async function POST(req: Request) {
  const h = req.headers,
    origin = h.get("origin");
  if (
    !origin ||
    ![
      siteUrl,
      new URL(req.url).origin,
      ...(!process.env.VERCEL &&
      /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(h.get("host") ?? "")
        ? ["http://" + h.get("host")]
        : []),
      process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : "",
    ].includes(origin) ||
    h.get("sec-fetch-site") === "cross-site"
  )
    return fail(403);
  if (h.get("content-type")?.split(";")[0] !== "application/json")
    return fail(415);
  if (!req.body || Number(h.get("content-length")) > 8192) return fail(413);
  const ip = process.env.VERCEL ? h.get("x-real-ip") || "unknown" : "local";
  if (limited(ip)) return fail(429);
  let payload;
  try {
    const reader = req.body.getReader(),
      decoder = new TextDecoder();
    let body = "",
      bytes = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 8192) {
        await reader.cancel();
        return fail(413);
      }
      body += decoder.decode(value, { stream: true });
    }
    payload = JSON.parse(body + decoder.decode());
  } catch {
    return fail(400);
  }
  const { message, slug } = payload ?? {};
  if (
    typeof message !== "string" ||
    !message.trim() ||
    message.length > 1500 ||
    !posts().some((p) => p.slug === slug)
  )
    return fail(400);
  const data = JSON.stringify({
    slug,
    message: message.trim(),
    sentAt: new Date().toISOString(),
  });
  try {
    const dest = process.env.FEEDBACK_WEBHOOK_URL;
    if (dest) {
      if (new URL(dest).protocol !== "https:") return fail(503);
      const token = process.env.FEEDBACK_WEBHOOK_TOKEN;
      const response = await fetch(dest, {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(6000),
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: "Bearer " + token } : {}),
        },
        body: data,
      });
      if (!response.ok) return fail(502);
    } else if (
      !process.env.VERCEL &&
      (process.env.NODE_ENV === "development" ||
        process.env.LOCAL_INBOX === "1")
    ) {
      await mkdir(".feedback", { recursive: true });
      await appendFile(".feedback/messages.jsonl", data + "\n");
    } else return fail(503);
    return Response.json({ ok: true });
  } catch {
    return fail(502);
  }
}
