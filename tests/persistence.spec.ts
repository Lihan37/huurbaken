import { test, expect } from "@playwright/test";
import { randomInt } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
for (const locale of ["nl", "en"] as const) {
  test(`${locale}: browser submission is persisted in real Supabase`, async ({
    page,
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
    const name = `Browser verification ${locale} ${Date.now()}`;
    try {
      // Simulate distinct proxy addresses on localhost so repeat verification
      // does not consume an earlier test run's production rate-limit bucket.
      await page.setExtraHTTPHeaders({
        "x-real-ip": `127.1.${randomInt(0, 256)}.${randomInt(1, 255)}`,
      });
      await page.goto(`/${locale}/contact`);
      await expect(page.locator(".config-notice")).toHaveCount(0);
      await page.locator("#name").fill(name);
      await page.locator("#email").fill("test@example.invalid");
      await page.locator("#phone").fill("+49 301234567");
      await page.locator("#city").fill("Berlin");
      await page.locator("#type").selectOption("apartment");
      await page.locator("#rental").selectOption("rented");
      await page.locator("#preferred").selectOption("email");
      await page.locator("#consent").check();
      const response = page.waitForResponse("**/api/leads");
      await page.locator("button[type=submit]").click();
      expect((await response).status()).toBe(201);
      await expect(page.locator(".form-success")).toBeVisible();
      await expect(page.locator(".form-success h2")).toHaveText(
        locale === "nl"
          ? "Uw aanvraag is ontvangen."
          : "Your enquiry has been received.",
      );
      const { data, error } = await db
        .from("leads")
        .select("locale,privacy_consent,preferred")
        .eq("name", name)
        .single();
      expect(error).toBeNull();
      expect(data).toEqual({
        locale,
        privacy_consent: true,
        preferred: "email",
      });
    } finally {
      // Remove only the synthetic row this test created; never existing data.
      const { error } = await db.from("leads").delete().eq("name", name);
      expect(error).toBeNull();
    }
  });
}
