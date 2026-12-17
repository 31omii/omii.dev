import { sketches } from "../data/sketches.ts";
import { projects as projectData } from "../data/projects.ts";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
const base = process.env.TEST_URL || "http://127.0.0.1:3000";
assert(
  ["localhost", "127.0.0.1"].includes(new URL(base).hostname),
  "Use a local test server",
);
mkdirSync("screenshots", { recursive: true });
const b = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
});
const errors = [];
function observe(page) {
  page.setDefaultTimeout(6500);
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (
      msg.type() === "error" &&
      !msg.text().startsWith("Failed to load resource")
    )
      errors.push(msg.text());
  });
}
try {
  const p = await b.newPage({ viewport: { width: 1440, height: 950 } });
  observe(p);
  const url = (path) => base + path;
  let captureMode = false;
  const goto = async (path) => {
    const res = await p.goto(url(path));
    assert.equal(res.status(), 200, path);
    await p.evaluate(() => document.fonts.ready);
    if (path !== "/" || p.viewportSize().width !== 1440 || captureMode) {
      await p.waitForSelector(".curtain:not([hidden])");
      await p.waitForFunction(
        () =>
          document
            .querySelector(".curtain")
            .getAnimations()
            .some((a) => a.currentTime > 320) ||
          document.querySelector(".curtain").hidden,
      );
      await p.keyboard.press("Escape");
      await p.waitForSelector(".curtain", { state: "hidden" });
    }
  };
  await goto("/");
  await p.waitForSelector(".curtain:not([hidden])");
  await p.waitForTimeout(720);
  await p.screenshot({ path: "screenshots/intro.png" });
  assert.equal(await p.locator(".flight[data-state]").count(), 0);
  captureMode = true;
  await p.waitForSelector(".curtain", { state: "hidden" });
  await p.waitForFunction(
    () =>
      [...document.querySelectorAll(".near-wing use")].filter(
        (el) => el.getBBox().height > 0,
      ).length === 3,
  );
  assert.equal(
    await p
      .locator(".glint")
      .first()
      .evaluate((el) => getComputedStyle(el).animationDuration),
    "2.3s",
  );
  const firstProject = p.locator(".project-name").first();
  assert.equal(
    await firstProject.evaluate(
      (el) => getComputedStyle(el, "::after").transitionDuration,
    ),
    "0.44s",
  );
  const expanded = await firstProject.getAttribute("data-underline-expanded");
  await p.waitForFunction(
    (previous) =>
      document
        .querySelector(".project-name")
        ?.getAttribute("data-underline-expanded") !== previous,
    expanded,
  );
  await p.waitForFunction(
    () => document.querySelectorAll(".flight[data-state]").length === 3,
  );
  assert.equal(await p.locator("main img").count(), 0);
  await p.locator("button[aria-expanded]").hover();
  await p.waitForSelector(".reveal");
  await p.mouse.move(1, 1);
  await p.waitForSelector(".reveal", { state: "hidden" });
  for (const link of await p.locator(".story-link").all()) {
    await link.hover();
    await p.waitForTimeout(420);
    const name = await link.innerText();
    assert.equal(await p.locator(".vertical b").innerText(), name);
    assert.equal(await p.locator("#story [aria-hidden=false]").count(), 1);
    await link.focus();
    await p.keyboard.press("Escape");
    await p.waitForSelector(".vertical", { state: "hidden" });
  }
  await p.mouse.move(1, 1);
  await p.locator(".story-link").first().hover();
  await p.waitForTimeout(450);
  await p.screenshot({ path: "screenshots/timeline.png" });
  const press = async (k, path) => {
    await p.keyboard.press(k);
    await p.waitForURL(url(path));
    await p.waitForTimeout(500);
  };
  await press("s", "/sketches");
  assert.equal(await p.locator(".collections a").count(), sketches.length);
  assert.equal(await p.locator(".collection svg").count(), 0);
  assert.deepEqual(
    await p.locator(".collections a").allInnerTexts(),
    sketches.map((group) => group.title),
  );
  assert.equal(
    await p
      .getByRole("link", { name: "Yashraj on Apple Music" })
      .getAttribute("href"),
    "https://music.apple.com/in/artist/yashraj/1530263031",
  );
  for (const { id, works } of sketches) {
    await p.locator(`.collection[id="${id}"]`).click();
    await p.waitForURL(url("/sketches/" + id));
    await p.locator("section button").first().waitFor();
    assert.equal(await p.locator("section button").count(), works.length);
    assert(!(await p.locator(".curtain").isVisible()));
    await p.locator('main a[href^="/sketches#"]').click();
    await p.waitForURL(url("/sketches#" + id));
  }
  const sample = sketches.find((group) => group.works.length >= 3);
  assert(
    sample,
    "Gallery interaction tests require three drawings in one collection",
  );
  const folderPath = "/sketches/" + sample.id;
  await p.locator(`.collection[id="${sample.id}"]`).click();
  await p.waitForURL(url(folderPath));
  const strip = p.locator("#drawings");
  assert(await strip.evaluate((el) => el.scrollHeight > el.clientHeight));
  await p.keyboard.press("ArrowDown");
  await p.waitForFunction(
    () => document.querySelector("#drawings").scrollTop > 30,
  );
  await p.locator("#drawings button:nth-child(2)[data-current=true]").waitFor();
  assert.equal(
    await p
      .locator("#drawings button:nth-child(2) img")
      .evaluate((el) => getComputedStyle(el).filter),
    "none",
  );
  await p.keyboard.press("Enter");
  await p.waitForURL(url(sample.works[1].href));
  await p.keyboard.press("ArrowRight");
  await p.waitForURL(url(sample.works[2].href));
  await p.keyboard.press("Escape");
  await p.waitForURL(url(folderPath));
  assert(
    await strip
      .locator("button")
      .nth(2)
      .evaluate((el) => el === document.activeElement),
  );
  await p.keyboard.press("Home");
  await p.waitForFunction(
    () => document.querySelector("#drawings").scrollTop === 0,
  );
  await strip.hover();
  await p.mouse.wheel(0, 90);
  await p.waitForSelector("#drawings[data-scrolling]");
  await p.waitForSelector("#drawings button:nth-child(2)[data-current=true]");
  await p.waitForSelector("#drawings:not([data-scrolling])");
  await p.keyboard.press("ArrowUp");
  await p.waitForFunction(
    () => document.querySelector("#drawings").scrollTop === 0,
  );
  await p.locator("section button").first().click();
  await p.locator("dialog[open]").waitFor();
  assert.equal(await p.locator("dialog p,dialog figcaption").count(), 0);
  assert(await p.locator("dialog img").getAttribute("alt"));
  await p.keyboard.press("ArrowLeft");
  await p.waitForURL(url(sample.works[sample.works.length - 1].href));
  await p.keyboard.press("ArrowRight");
  await p.waitForURL(url(sample.works[0].href));
  await p.keyboard.press("ArrowRight");
  assert.equal(
    await p.locator("dialog img").getAttribute("src"),
    sample.works[1].src,
  );
  await p.keyboard.press("ArrowLeft");
  await p.keyboard.press("Escape");
  await p.locator("dialog").waitFor({ state: "hidden" });
  await press("b", "/blog");
  const blogs = await p
    .locator("article h2 a")
    .evaluateAll((a) => a.map((x) => x.getAttribute("href")));
  assert(blogs.length > 0 && !blogs.includes("/blog/draft"));
  const dates = await p
    .locator("article time")
    .evaluateAll((ts) => ts.map((t) => t.dateTime));
  assert.deepEqual(dates, [...dates].sort().reverse());
  await p.locator("article h2 a").first().click();
  await p.waitForURL(url(blogs[0]));
  if (await p.getByText("next step", { exact: true }).count()) {
    await p.getByText("next step", { exact: true }).first().click();
    assert(await p.getByText(/2 \/ 5/).count());
  }
  const ta = p.locator("textarea"),
    submit = p.locator("form button");
  assert(await submit.isDisabled());
  await ta.focus();
  await p.keyboard.type("hbps");
  assert.equal(await ta.inputValue(), "hbps");
  assert.equal(p.url(), url(blogs[0]));
  if (process.env.TEST_LOCAL_INBOX === "1") {
    const response = p.waitForResponse((r) =>
      r.url().endsWith("/api/feedback"),
    );
    await submit.click();
    const result = await response;
    console.log("Feedback", result.status());
    assert.equal(result.status(), 200);
    await p.getByText("thanks for writing!").waitFor();
  }
  await p.locator("main article>a").first().click();
  await p.waitForURL(url("/blog"));
  await press("p", "/projects");
  const background = p.locator("canvas.waves");
  await background.waitFor();
  const initial = await background.evaluate((canvas) => canvas.toDataURL());
  await p.mouse.move(1350, 920);
  await p.waitForTimeout(450);
  assert(
    (await background.evaluate((canvas) => canvas.toDataURL())) !== initial,
  );
  const projects = await p
    .locator("article h2 a")
    .evaluateAll((a) => a.map((x) => x.getAttribute("href")));
  assert.deepEqual(
    projects,
    projectData.map((project) => "/projects/" + project.slug),
  );
  await p.locator("article h2 a").first().click();
  await p.waitForURL(url(projects[0]));
  if (projects.length > 1) {
    await p.locator("a[rel=next]").click();
    await p.waitForURL(url(projects[1]));
    await p.locator("a[rel=prev]").click();
    await p.waitForURL(url(projects[0]));
  }
  await p.locator("main article>a").click();
  await p.waitForURL(url("/projects"));
  await press("h", "/");
  assert(!(await p.locator(".curtain").isVisible()));
  const scene = () =>
    p.locator(".sky canvas").last().getAttribute("data-scene");
  const firstScene = await scene();
  const sequence = new Set([firstScene]);
  // Headless Chromium keeps tabs visible, so dispatch the same visibility events.
  for (let i = 0; i < 2; i++) {
    const before = await scene();
    await p.evaluate(() => {
      Object.defineProperty(document, "hidden", {
        configurable: true,
        value: true,
      });
      document.dispatchEvent(new Event("visibilitychange"));
      Reflect.deleteProperty(document, "hidden");
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await p.waitForFunction(
      (previous) =>
        document.querySelector(".sky canvas:last-child")?.dataset.scene !==
        previous,
      before,
    );
    await p.waitForFunction(
      () => document.querySelectorAll(".sky canvas").length === 1,
    );
    sequence.add(await scene());
    assert(!(await p.locator(".curtain").isVisible()));
  }
  const sky = p.locator(".sky canvas");
  await sky.hover();
  assert(await sky.evaluate((el) => el.matches(":hover")));
  for (const ignoreCache of [false, true]) {
    const cdp = await p.context().newCDPSession(p);
    await Promise.all([
      p.waitForEvent("domcontentloaded"),
      cdp.send("Page.reload", { ignoreCache }),
    ]);
    await p.locator(".curtain:not([hidden]) .kick").waitFor();
    assert.equal(await p.locator(".curtain .signature").count(), 0);
    await p.waitForTimeout(650);
    await p.keyboard.press("Escape");
    await p.waitForSelector(".curtain", { state: "hidden" });
    sequence.add(await scene());
    await cdp.detach();
  }
  assert.equal(
    sequence.size,
    5,
    "Tab returns and both reload modes should cycle across five scenes",
  );
  console.log("Scenes", [...sequence].join(", "));
  for (const path of ["/blog", "/projects", "/sketches", "/"]) {
    await p.locator('.topnav a[href="' + path + '"]').click();
    await p.waitForURL(url(path));
    assert(
      await p.evaluate(() =>
        [...document.querySelectorAll("main,main *")].every(
          (el) => !getComputedStyle(el).filter.includes("blur"),
        ),
      ),
    );
    assert(!(await p.locator(".curtain").isVisible()));
  }
  for (const path of [...blogs, ...projects]) {
    await goto(path);
    assert(await p.locator("h1").isVisible());
    assert(await p.locator('meta[property="og:title"]').count());
    for (const href of await p
      .locator('main a[href^="/"]')
      .evaluateAll((a) => a.map((x) => x.getAttribute("href"))))
      assert.equal((await p.request.get(url(href))).status(), 200, href);
    if (blogs.includes(path)) assert(await p.locator("textarea").isVisible());
    else if (projectData[projects.indexOf(path)].stack.length) {
      await p.locator("summary").click();
      assert(await p.locator("details ul").isVisible());
      await p.locator("summary").press("Enter");
      assert(!(await p.locator("details ul").isVisible()));
    }
  }
  console.log(blogs.length, "posts and", projects.length, "projects passed");
  for (const path of ["/blog/draft", "/blog/missing", "/projects/missing"])
    assert.equal((await p.request.get(url(path))).status(), 404);
  for (const path of ["/sitemap.xml", "/robots.txt"])
    assert.equal((await p.request.get(url(path))).status(), 200);
  const post = async (data, origin = base) =>
    (
      await p.request.post(url("/api/feedback"), { data, headers: { origin } })
    ).status();
  assert.equal(await post({}, "https://example.org"), 403);
  assert.equal(
    await post({ message: " ", slug: blogs[0].split("/").at(-1) }),
    400,
  );
  assert.equal(await post({ message: "x".repeat(8500) }), 413);
  assert.equal(await post({ message: "draft", slug: "draft" }), 400);
  for (let i = 0; i < 4; i++) await post({});
  assert.equal(await post({}), 429);
  for (const width of [1440, 1280, 768, 390]) {
    await p.setViewportSize({
      width,
      height: width === 390 ? 844 : width === 768 ? 1024 : 950,
    });
    for (const path of [
      "/",
      "/blog",
      "/projects",
      "/sketches",
      ...blogs,
      ...projects,
      ...sketches.map(({ id }) => "/sketches/" + id),
    ]) {
      await goto(path);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        width + " " + path,
      );
      if (
        [
          "/",
          "/blog",
          "/projects",
          "/sketches",
          blogs[0],
          projects[0],
        ].includes(path)
      ) {
        await p.waitForTimeout(path === "/" ? 1100 : 580);
        await p.screenshot({
          path:
            "screenshots/" +
            (path.slice(1).replaceAll("/", "-") || "home") +
            "-" +
            width +
            ".png",
          fullPage: true,
        });
      }
    }
    console.log(width, "ok");
  }
  const m = await b.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  observe(m);
  await m.goto(base);
  await m.waitForTimeout(800);
  assert(!(await m.locator(".curtain").isVisible()));
  const link = m.locator("button.story-link").first();
  await link.tap();
  await m.locator(".vertical").waitFor();
  await link.tap();
  await m.locator(".vertical").waitFor({ state: "hidden" });
  const featured = m.locator(".project-link").first();
  const destination = await featured.getAttribute("href");
  await featured.tap();
  await m.waitForURL(url(destination));
  await m.goto(base + "/sketches");
  await m.locator(`.collection[id="${sample.id}"]`).tap();
  await m.waitForURL(url(folderPath));
  await m.locator("section button").last().tap();
  await m.locator("dialog[open]").waitFor();
  assert.equal(
    await m.locator("dialog img").getAttribute("src"),
    sample.works.at(-1).src,
  );
  await m.getByText("close ×").tap();
  await m.goto(base + "/");
  await m.locator('.topnav a[href="/sketches"]').tap();
  await m.waitForURL(url("/sketches"));
  await m.locator(".collections").waitFor();
  assert.deepEqual(errors, []);
  console.log("All checks passed");
} finally {
  await b.close();
}
