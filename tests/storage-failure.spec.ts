import { test, expect } from "@playwright/test";
import { createServer, type Server } from "node:http";
import { spawn, type ChildProcess } from "node:child_process";
import { resolve } from "node:path";

test.describe("real application with injected database failures", () => {
  test.describe.configure({ mode: "serial" });
  let backend: Server;
  let app: ChildProcess;
  let mode: "insert-error" | "rpc-error" | "denied" = "insert-error";
  let insertAttempts = 0;
  const origin = "http://localhost:3101";
  test.beforeAll(async () => {
    backend = createServer((req, res) => {
      res.setHeader("content-type", "application/json");
      if (req.url?.includes("/rpc/claim_lead_attempt")) {
        res.statusCode = mode === "rpc-error" ? 503 : 200;
        res.end(
          mode === "rpc-error"
            ? JSON.stringify({ message: "Injected test database failure" })
            : JSON.stringify(mode !== "denied"),
        );
      } else {
        insertAttempts++;
        res.statusCode = 503;
        res.end(JSON.stringify({ message: "Injected test insert failure" }));
      }
    });
    await new Promise<void>((done) => backend.listen(0, "127.0.0.1", done));
    const address = backend.address();
    if (!address || typeof address === "string")
      throw Error("Test backend could not bind");
    app = spawn(
      process.execPath,
      [
        resolve("node_modules/next/dist/bin/next"),
        "start",
        "--hostname",
        "127.0.0.1",
        "--port",
        "3101",
      ],
      {
        stdio: "ignore",
        env: {
          ...process.env,
          NEXT_TELEMETRY_DISABLED: "1",
          SUPABASE_URL: `http://127.0.0.1:${address.port}`,
          SUPABASE_SERVICE_ROLE_KEY: "test-only-no-real-credentials",
          RATE_LIMIT_SECRET:
            "test-only-rate-limit-secret-at-least-32-characters",
        },
      },
    );
    let ready = false;
    for (let i = 0; i < 100; i++) {
      if (app.exitCode !== null)
        throw Error("Isolated test application exited before startup");
      try {
        ready = (
          await fetch(origin + "/en/contact", {
            signal: AbortSignal.timeout(500),
          })
        ).ok;
      } catch {}
      if (ready) break;
      await new Promise((done) => setTimeout(done, 100));
    }
    if (!ready) throw Error("Isolated test application did not start");
  });
  test.afterAll(async () => {
    app?.kill();
    if (backend) {
      backend.closeAllConnections();
      await new Promise<void>((done) => backend.close(() => done()));
    }
  });
  for (const locale of ["nl", "en"] as const) {
    test(`${locale}: failed database insert shows error, never success`, async ({
      page,
    }) => {
      mode = "insert-error";
      const before = insertAttempts;
      await page.goto(origin + `/${locale}/contact`);
      await page.locator("#name").fill("Failure verification");
      await page.locator("#email").fill("test@example.invalid");
      await page.locator("#phone").fill("123456789");
      await page.locator("#city").fill("Berlin");
      await page.locator("#type").selectOption("house");
      await page.locator("#rental").selectOption("rented");
      await page.locator("#consent").check();
      const response = page.waitForResponse("**/api/leads");
      await page.locator("button[type=submit]").click();
      expect((await response).status()).toBe(503);
      expect(insertAttempts).toBeGreaterThan(before);
      await expect(page.locator(".form-alert")).toContainText(
        locale === "nl" ? "niet worden opgeslagen" : "could not be saved",
      );
      await expect(page.locator(".form-success")).toHaveCount(0);
      await expect(page.locator("#name")).toHaveValue("Failure verification");
      await expect(page.locator("button[type=submit]")).toBeEnabled();
    });
  }
  for (const scenario of ["rpc-error", "denied"] as const) {
    test(`${scenario}: rejects request before insert`, async ({ request }) => {
      mode = scenario;
      const before = insertAttempts;
      const response = await request.post(origin + "/api/leads", {
        data: {
          locale: "en",
          name: "Failure verification",
          email: "test@example.invalid",
          phone: "123456789",
          city: "Berlin",
          type: "house",
          rental: "rented",
          consent: true,
          website: "",
        },
      });
      expect(response.status()).toBe(scenario === "denied" ? 429 : 503);
      expect(await response.json()).toEqual({
        code: scenario === "denied" ? "rate" : "error",
      });
      expect(insertAttempts).toBe(before);
    });
  }
});
