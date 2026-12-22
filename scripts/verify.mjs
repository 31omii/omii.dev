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
  const p = await b.newPage({
    colorScheme: "light",
    viewport: { width: 1440, height: 950 },
  });
  observe(p);
  const url = (path) => base + path;
  const goto = async (path) => {
    const res = await p.goto(url(path));
    assert.equal(res.status(), 200, path);
    await p.evaluate(() => document.fonts.ready);
  };
  await goto("/");
  const icon = await p
    .locator('link[rel="icon"][type="image/svg+xml"]')
    .first()
    .getAttribute("href");
  const response = await p.request.get(new URL(icon, base).href);
  assert.equal(response.status(), 200);
  assert.match(response.headers()["content-type"], /image\/svg\+xml/);

  // Inspect timing even on a slow machine where animations can finish before load.
  async function checkEntrance(page) {
    const timing = await page.locator("main h1").evaluate((heading) => {
      const main = heading.closest("main");
      return [...main.querySelectorAll("*")]
        .map((el) => getComputedStyle(el))
        .filter((style) => style.animationName === "focus-in")
        .map((style) => [
          parseFloat(style.animationDelay),
          parseFloat(style.animationDuration),
        ]);
    });
    if (
      await page.evaluate(
        () => matchMedia("(prefers-reduced-motion: reduce)").matches,
      )
    ) {
      assert.equal(timing.length, 0);
      return;
    }
    assert(timing.length >= 2, page.url());
    assert.equal(timing[0][0], 0);
    assert(timing.at(-1)[0] > 0);
    for (const [delay, duration] of timing) {
      assert.equal(Math.round((delay + duration) * 1000), 1500, page.url());
    }
  }
  const waitForEntrance = (page) =>
    page.waitForFunction(
      () =>
        !document
          .querySelector("main")
          .getAnimations({ subtree: true })
          .some((a) => a.animationName === "focus-in"),
    );
  await checkEntrance(p);
  const postscript = p.locator(".postscript");
  const note = await postscript.innerText();
  assert(note.startsWith("P.S."));
  assert(
    await p
      .locator(".mast")
      .evaluate((el) => getComputedStyle(el).borderBottomWidth === "0px"),
  );
  assert.equal(await p.locator(".social a").count(), 4);
  for (const anchor of await p.locator(".social a").all()) {
    await anchor.hover();
    const label = anchor.locator("span");
    assert.equal(
      await label.innerText(),
      await anchor.getAttribute("aria-label"),
    );
    await p.waitForFunction(
      (el) => getComputedStyle(el).opacity === "1",
      await label.elementHandle(),
    );
    assert.equal(
      await label.evaluate((el) => getComputedStyle(el).opacity),
      "1",
    );
  }
  const theme = () => p.evaluate(() => document.documentElement.dataset.theme);
  assert.equal(await theme(), "light");
  const positions = () =>
    p.locator(".mast a, .theme-switch").evaluateAll((elements) =>
      elements.map((el) => {
        const { x, y, width } = el.getBoundingClientRect();
        return [x, y, width];
      }),
    );
  const initialHeader = await positions();
  assert.deepEqual(await p.locator(".topnav a").allTextContents(), [
    "Home",
    "Projects",
    "Blogs",
    "Sketches",
  ]);
  assert.equal(await p.locator(".mast kbd, [aria-keyshortcuts]").count(), 0);
  for (const link of await p.locator(".mast a, .theme-switch").all()) {
    await link.hover();
    assert.deepEqual(await positions(), initialHeader);
  }
  for (const key of ["p", "b", "s", "t"]) {
    await p.keyboard.press(key);
    assert.equal(p.url(), url("/"));
    assert.equal(await theme(), "light");
  }
  await p.getByRole("button", { name: "Switch to Dark" }).click();
  assert.equal(await theme(), "dark");
  assert.deepEqual(await positions(), initialHeader);
  await p.getByRole("button", { name: "Switch to Light" }).click();
  assert.equal(await theme(), "light");
  await p.locator(".theme-switch").click();
  assert.equal(await theme(), "dark");
  await goto("/");
  assert.equal(await theme(), "dark");
  assert.equal(await p.locator("main img").count(), 0);
  await p.locator("button[aria-expanded]").hover();
  await p.waitForSelector(".reveal");
  await p.mouse.move(1, 1);
  await p.waitForSelector(".reveal", { state: "hidden" });
  for (const link of await p.locator(".story-link").all()) {
    await link.hover();
    await p.waitForTimeout(420);
    assert.equal(await postscript.innerText(), note);
    assert(await postscript.isVisible());
    const underline = await link.evaluate(
      (el) => getComputedStyle(el, "::after").height,
    );
    assert.equal(underline, "1px");
    const name = await link.innerText();
    assert.equal(await p.locator(".story-link[data-active]").innerText(), name);
    assert.equal(
      await p.locator('[aria-hidden="false"] .story-meta b').innerText(),
      name,
    );
    assert.equal(await p.locator("#story [aria-hidden=false]").count(), 1);
    await link.focus();
    await p.keyboard.press("Escape");
    await p.waitForSelector('[aria-hidden="false"] .story-meta', {
      state: "hidden",
    });
  }
  await p.mouse.move(1, 1);
  await p.locator(".story-link").first().hover();
  await p.waitForTimeout(450);
  assert.equal(await p.locator(".story-link[data-active]").count(), 1);
  await p.screenshot({ path: "screenshots/timeline.png" });
  const navigate = async (path) => {
    await p.locator(`.topnav a[href="${path}"]`).click();
    await p.waitForURL(url(path));
    await p.waitForTimeout(500);
  };
  await navigate("/sketches");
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
  await p.waitForFunction(
    () =>
      getComputedStyle(
        document.querySelector("#drawings button:nth-child(2) img"),
      ).filter === "none",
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
  assert(
    await p
      .locator("dialog")
      .evaluate((el) =>
        getComputedStyle(el, "::backdrop").backdropFilter.includes("blur"),
      ),
  );
  assert.equal(
    await p.locator("dialog img").evaluate((el) => getComputedStyle(el).filter),
    "none",
  );
  await p.locator("dialog img").evaluate((el) => el.decode());
  await p.waitForTimeout(320);
  await p.screenshot({ path: "screenshots/drawing-viewer.png" });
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
  await navigate("/blog");
  assert.equal(await p.locator("h1").innerText(), "Blogs");
  await p.keyboard.press("h");
  assert.equal(p.url(), url("/blog"));
  const dateFont = await p
    .locator("article time")
    .first()
    .evaluate((el) => getComputedStyle(el).fontFamily);
  assert.match(dateFont, /^"?SF Mono"?/);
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
  const beforeTyping = await theme();
  await p.keyboard.type("hbpst");
  assert.equal(await ta.inputValue(), "hbpst");
  assert.equal(await theme(), beforeTyping);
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
  await navigate("/projects");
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
  await navigate("/");
  await checkEntrance(p);
  for (const path of ["/blog", "/projects", "/sketches", "/"]) {
    await navigate(path);
    await checkEntrance(p);
    await waitForEntrance(p);
    assert.equal(
      await p.locator("main h1").evaluate((el) => getComputedStyle(el).filter),
      "none",
    );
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
    let layout;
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
      if (width === 1440) await checkEntrance(p);
      const geometry = await p
        .locator(".mast,main,main > :first-child")
        .evaluateAll((elements) =>
          elements.map((el) => {
            const { x, width } = el.getBoundingClientRect();
            return [x, width, el.offsetTop];
          }),
        );
      layout ??= geometry;
      assert.deepEqual(geometry, layout, width + " layout " + path);
      const [left, columnWidth] = geometry[1];
      // The browser reserves a stable scrollbar gutter outside the body.
      const pageWidth = await p.evaluate(() => document.body.clientWidth);
      assert(
        Math.abs(left * 2 + columnWidth - pageWidth) < 1,
        "Centered column on " + path,
      );
      assert.equal(geometry[0][0], left);
      assert.equal(geometry[0][1], columnWidth);
      assert(
        await p.getByRole("link", { name: "Home", exact: true }).isVisible(),
      );
      assert.equal(await p.locator(".topnav a[aria-current]").count(), 1);
      if (path === "/") {
        const name = await p.locator("main h1").boundingBox();
        const nav = await p.locator(".topnav").boundingBox();
        assert(name.x === nav.x && name.y >= nav.y + nav.height + 24);
        assert.equal(await p.locator(".bio a").count(), 2);
        await p.locator(".theme-switch").click();
        await p.mouse.move(0, 0);
        await p.waitForFunction(
          () =>
            document.querySelector(".home").getAnimations({ subtree: true })
              .length === 0,
        );
        await p.screenshot({
          path: "screenshots/light-" + width + ".png",
          fullPage: true,
        });
        await p.locator(".theme-switch").click();
      }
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
        await waitForEntrance(p);
        if (path === "/") await p.waitForTimeout(350);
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
  await checkEntrance(m);
  const link = m.locator("button.story-link").first();
  await link.tap();
  await m.locator('[aria-hidden="false"] .story-meta').waitFor();
  await link.tap();
  await m
    .locator('[aria-hidden="false"] .story-meta')
    .waitFor({ state: "hidden" });
  const workLink = m.locator("a.story-link").first();
  const destination = await workLink.getAttribute("href");
  await workLink.tap();
  await m.waitForURL(url(destination));
  await m.goto(base + "/sketches");
  await checkEntrance(m);
  await m.locator(`.collection[id="${sample.id}"]`).tap();
  await m.waitForURL(url(folderPath));
  await m.locator("section button").last().tap();
  await m.locator("dialog[open]").waitFor();
  assert.equal(
    await m.locator("dialog img").getAttribute("src"),
    sample.works.at(-1).src,
  );
  await m.getByRole("button", { name: "Close viewer" }).tap();
  await m.locator("dialog").waitFor({ state: "hidden" });
  await m.goto(base + "/");
  await m.locator('.topnav a[href="/sketches"]').tap();
  await m.waitForURL(url("/sketches"));
  await m.locator(".collections").waitFor();
  assert.deepEqual(errors, []);
  console.log("All checks passed");
} finally {
  await b.close();
}
