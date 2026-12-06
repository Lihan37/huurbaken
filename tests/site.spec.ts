import { test, expect } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";
import { randomInt } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
const paths = {
  nl: [
    "/nl",
    "/nl/werkwijze",
    "/nl/vastgoed",
    "/nl/over-ons",
    "/nl/contact",
    "/nl/privacy",
  ],
  en: [
    "/en",
    "/en/how-it-works",
    "/en/property-types",
    "/en/about",
    "/en/contact",
    "/en/privacy",
  ],
};
for (const locale of ["nl", "en"] as const) {
  test(`${locale}: all pages, language switch, metadata and navigation`, async ({
    page,
  }) => {
    for (let i = 0; i < paths[locale].length; i++) {
      const response = await page.goto(paths[locale][i]);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("link[rel='canonical']")).toHaveAttribute(
        "href",
        new RegExp(paths[locale][i] + "$"),
      );
      const opposite = locale === "nl" ? "en" : "nl";
      await page
        .locator(".language-switch a", { hasText: opposite.toUpperCase() })
        .click();
      await expect(page).toHaveURL(new RegExp(paths[opposite][i] + "$"));
      await expect(page.locator("html")).toHaveAttribute("lang", opposite);
    }
  });
  test(`${locale}: client validation and truthful unconfigured submission`, async ({
    page,
  }) => {
    await page.goto(`/${locale}/contact`);
    await page.locator("button[type=submit]").click();
    await expect(page.locator("#name")).toBeFocused();
    await expect(page.locator("#name-error")).toBeVisible();
    await page.locator("#name").fill("Website Test");
    await page.locator("#email").fill("invalid");
    await page.locator("#phone").fill("123");
    await page.locator("#city").fill("Berlin");
    await page.locator("button[type=submit]").click();
    await expect(page.locator("#email-error")).toBeVisible();
    await expect(page.locator("#phone-error")).toBeVisible();
    await page.locator("#email").fill("test@example.invalid");
    await page.locator("#phone").fill("+49 301234567");
    await page.locator("#type").selectOption("apartment");
    await page.locator("#rental").selectOption("rented");
    await page.locator("button[type=submit]").click();
    await expect(page.locator("#consent-error")).toBeVisible();
    await page.locator("#consent").check();
    if (!process.env.SUPABASE_URL) {
      const response = page.waitForResponse("**/api/leads");
      await page.locator("button[type=submit]").click();
      expect((await response).status()).toBe(503);
      await expect(page.locator(".form-alert")).toContainText(
        locale === "nl" ? "demonstratiewebsite" : "demonstration website",
      );
      await expect(page.locator(".form-success")).toHaveCount(0);
    }
  });
}
for (const width of [360, 768, 1024, 1440, 1920]) {
  test(`responsive layout at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of [...paths.nl, ...paths.en]) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        route,
      ).toBe(true);
      await expect(page.locator("h1")).toBeVisible();
    }
    if (width === 360 || width === 1440) {
      await page.goto("/nl");
      await page.screenshot({
        path: `test-results/home-${width}.png`,
        fullPage: true,
      });
    }
  });
}
test("mobile menu, escape and navigation", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/en");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  await expect(page.locator("#mobile-navigation")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-navigation")).not.toBeVisible();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page
    .locator("#mobile-navigation")
    .getByRole("link", { name: "Property types" })
    .click();
  await expect(page).toHaveURL(/\/en\/property-types$/);
  await expect(page.locator("#mobile-navigation")).not.toBeVisible();
});
test("FAQ works with keyboard and skip link is available", async ({ page }) => {
  await page.goto("/en");
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  const question = page.locator("summary").first();
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("details").first()).toHaveAttribute("open", "");
});
for (const route of [
  "/nl",
  "/en",
  "/nl/contact",
  "/en/contact",
  "/en/how-it-works",
  "/nl/vastgoed",
  "/en/about",
  "/nl/privacy",
]) {
  test(`accessibility ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      result.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => ({
          target: n.target,
          message: n.failureSummary,
        })),
      })),
    ).toEqual([]);
  });
}
test("server rejects invalid, forged, bot and oversized requests", async ({
  request,
}) => {
  expect((await request.post("/api/leads", { data: {} })).status()).toBe(422);
  expect(
    (
      await request.post("/api/leads", {
        data: {},
        headers: { origin: "https://other.example" },
      })
    ).status(),
  ).toBe(403);
  expect(
    (
      await request.post("/api/leads", { data: { message: "x".repeat(17000) } })
    ).status(),
  ).toBe(413);
  const bot = {
    locale: "en",
    name: "Test",
    email: "test@example.invalid",
    phone: "123456789",
    city: "Berlin",
    type: "apartment",
    rental: "rented",
    consent: true,
    website: "https://spam.example",
  };
  expect((await request.post("/api/leads", { data: bot })).status()).toBe(422);
});
test("404, default Dutch, sitemap, robots and brand assets", async ({
  request,
}) => {
  const root = await request.get("/");
  expect(root.url()).toMatch(/\/nl$/);
  expect((await request.get("/en/no-such-page")).status()).toBe(404);
  expect((await request.get("/de")).status()).toBe(404);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain("/en/property-types");
  for (const route of [
    "/robots.txt",
    "/brand/logo.svg",
    "/brand/logo-light.svg",
    "/brand/mark.svg",
    "/brand/mark-light.svg",
    "/favicon.svg",
    "/favicon.ico",
    "/opengraph-image.png",
    "/opengraph-image-nl.png",
    "/apple-touch-icon.png",
  ]) {
    expect((await request.get(route)).status()).toBe(200);
  }
});
test("configured Supabase: persist and remove synthetic lead", async ({
  request,
}) => {
  test.skip(
    !process.env.SUPABASE_URL ||
      !process.env.SUPABASE_SERVICE_ROLE_KEY ||
      !process.env.RATE_LIMIT_SECRET,
    "Live credentials are not configured",
  );
  const db = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } },
  );
  const name = `Integration Test ${Date.now()}`;
  try {
    const res = await request.post("/api/leads", {
      headers: {
        "x-real-ip": `127.2.${randomInt(0, 256)}.${randomInt(1, 255)}`,
      },
      data: {
        locale: "en",
        name,
        email: "test@example.invalid",
        phone: "123456789",
        city: "Berlin",
        type: "apartment",
        rental: "rented",
        consent: true,
        website: "",
      },
    });
    expect(res.status()).toBe(201);
    const { data, error } = await db
      .from("leads")
      .select("name,privacy_consent")
      .eq("name", name)
      .single();
    expect(error).toBeNull();
    expect(data?.privacy_consent).toBe(true);
  } finally {
    await db.from("leads").delete().eq("name", name);
  }
});
