import { NextRequest, NextResponse } from "next/server";
import { createHmac } from "node:crypto";
import { leadSchema, fieldErrors } from "@/lib/lead-schema";
import { getStorage, storageConfigured } from "@/lib/storage";
export const runtime = "nodejs";
export async function POST(request: NextRequest) {
  const reply = (body: object, status: number) =>
    NextResponse.json(body, {
      status,
      headers: { "Cache-Control": "no-store" },
    });
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin)
    return reply({ code: "error" }, 403);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return reply({ code: "invalid" }, 415);
  if (Number(request.headers.get("content-length")) > 16384)
    return reply({ code: "invalid" }, 413);
  let raw: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply({ code: "invalid" }, 400);
    let size = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 16384) {
        await reader.cancel();
        return reply({ code: "invalid" }, 413);
      }
      chunks.push(value);
    }
    raw = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return reply({ code: "invalid" }, 400);
  }
  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success)
    return reply({ code: "invalid", fields: fieldErrors(parsed.error) }, 422);
  if (!storageConfigured()) return reply({ code: "unavailable" }, 503);
  try {
    const db = getStorage();
    // Vercel supplies x-real-ip. Raw IP addresses are never persisted.
    const ip =
      request.headers.get("x-real-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      "local";
    const token = createHmac("sha256", process.env.RATE_LIMIT_SECRET!)
      .update(ip)
      .digest("hex");
    const limit = await db
      .rpc("claim_lead_attempt", { p_key: token })
      .abortSignal(AbortSignal.timeout(12000));
    if (limit.error) return reply({ code: "error" }, 503);
    if (!limit.data) return reply({ code: "rate" }, 429);
    const { website, consent, ...lead } = parsed.data;
    void website;
    const { error } = await db
      .from("leads")
      .insert({
        ...lead,
        privacy_consent: consent,
        privacy_version: "2026-12-06",
      })
      .abortSignal(AbortSignal.timeout(12000));
    if (error) return reply({ code: "error" }, 503);
    return reply({ ok: true }, 201);
  } catch {
    return reply({ code: "error" }, 503);
  }
}
