import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the complete Rehn homepage story", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Rehn Trauringe — Jewellery, Wedding Rings &amp; Watches/);
  assert.match(html, /Your Vision\. Our Craft\./);
  assert.match(html, /Find Something Worth Keeping\./);
  assert.match(html, /Expertise, Made Personal\./);
  assert.match(html, /Timepieces with Character\./);
  assert.match(html, /Come In\. Take Your Time\./);
  assert.match(html, /Book a Consultation/);
  assert.match(html, /Kronstraße 24, 76829 Landau in der Pfalz/);
  assert.match(html, /Since 1869/);
  assert.doesNotMatch(html, /\[(?:BUSINESS|PHONE|EMAIL|WEEKDAY|SATURDAY|SUNDAY)_/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("preserves the scroll film and adds accessible interactive explorers", async () => {
  const [hero, materials, services, navigation, css, page] = await Promise.all([
    readFile(new URL("../app/scroll-video-hero.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/material-explorer.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/services-explorer.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/site-navigation.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(hero, /requestAnimationFrame/);
  assert.match(hero, /seekInFlightRef/);
  assert.match(hero, /pendingSeekTimeRef/);
  assert.match(hero, /gold-ring-scrub\.mp4/);
  assert.doesNotMatch(hero, /autoPlay/);

  assert.match(materials, /role="radiogroup"/);
  assert.match(materials, /type="range"/);
  assert.match(materials, /engagement-ring-sketch\.png/);
  assert.match(materials, /engagement-ring-rose\.png/);
  assert.match(materials, /engagement-ring-yellow\.png/);
  assert.match(services, /aria-expanded/);
  assert.match(navigation, /aria-controls="mobile-navigation"/);
  assert.match(navigation, /prefers-reduced-motion|Escape/);

  assert.match(css, /height:\s*285vh/);
  assert.match(css, /width:\s*100vw/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /grid-template-columns:\s*repeat\(4/);
  assert.match(page, /brands\.map/);
  assert.match(page, /contactDetails\.hours/);
});

test("ships every supplied brand logo and working future-route placeholders", async () => {
  const brandFiles = (await readdir(new URL("../public/brands/", import.meta.url)))
    .filter((file) => file.endsWith(".png"));
  assert.equal(brandFiles.length, 12);

  for (const file of [
    "engagement-ring-sketch.png",
    "engagement-ring-rose.png",
    "engagement-ring-yellow.png",
  ]) {
    await access(new URL(`../public/media/${file}`, import.meta.url));
  }

  for (const pathname of ["/rings", "/watches", "/services", "/brands", "/legal", "/privacy"]) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
  }
});
