import { NextResponse } from "next/server";
import { getLeadsCollection, isDbConfigured } from "@/lib/mongodb";
import { parsePkr, uid } from "@/lib/format";
import type { Lead, LeadStage } from "@/lib/types";

/**
 * Lead intake for the n8n WhatsApp agent.
 *
 * POST /api/leads — n8n sends one JSON lead per WhatsApp conversation turn:
 *   { phone, name, reply_text, budget, area, property_type, timeline,
 *     pre_approved, status, viewing_day, viewing_time, notes, received_at }
 *   If LEADS_API_SECRET is set in the environment, the request must carry
 *   a matching `x-api-key` header.
 *   Always answers 200 (unless auth fails) so the n8n flow never breaks:
 *   { ok: true, stored: true, id } or { ok: true, stored: false, reason }.
 *
 * GET /api/leads — { configured, leads } newest first, for the Leads page.
 *   When no database is configured the dashboard stays in demo mode.
 */

export const dynamic = "force-dynamic";

const STAGE_MAP: Record<string, LeadStage> = {
  New: "New",
  Qualified: "Contacted",
  "Viewing requested": "Viewing Booked",
  "Human handover": "Contacted",
};

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : v == null ? "" : String(v).trim();
}

function parseBudget(v: unknown): number {
  if (typeof v === "number" && Number.isFinite(v) && v > 0) return Math.round(v);
  if (typeof v === "string") return parsePkr(v) ?? 0;
  return 0;
}

function toLead(body: Record<string, unknown>): Lead {
  const propertyType = str(body.property_type);
  const area = str(body.area);
  const interest =
    propertyType && area ? `${propertyType}, ${area}` : propertyType || area || "WhatsApp enquiry";

  const receivedAt = str(body.received_at);
  const date = /^\d{4}-\d{2}-\d{2}/.test(receivedAt)
    ? receivedAt.slice(0, 10)
    : new Date().toISOString().slice(0, 10);

  const viewing = [str(body.viewing_day), str(body.viewing_time)].filter(Boolean).join(" ");
  const noteParts = [
    str(body.notes),
    str(body.timeline) ? `Timeline: ${str(body.timeline)}` : "",
    str(body.pre_approved) ? `Payment: ${str(body.pre_approved)}` : "",
    viewing ? `Viewing: ${viewing}` : "",
    str(body.reply_text) ? `AI reply: ${str(body.reply_text)}` : "",
  ].filter(Boolean);

  return {
    id: uid("lead"),
    name: str(body.name) || "WhatsApp lead",
    phone: str(body.phone),
    source: "WhatsApp",
    interest,
    budgetPkr: parseBudget(body.budget),
    stage: STAGE_MAP[str(body.status)] ?? "New",
    date,
    notes: noteParts.join("\n"),
  };
}

export async function POST(request: Request) {
  const secret = process.env.LEADS_API_SECRET;
  if (secret && request.headers.get("x-api-key") !== secret) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid JSON body" }, { status: 400 });
  }

  const lead = toLead(body);

  const collection = await getLeadsCollection().catch(() => null);
  if (!collection) {
    return NextResponse.json({ ok: true, stored: false, reason: "database not configured" });
  }

  try {
    await collection.insertOne({ ...lead, raw: body, createdAt: new Date() });
    return NextResponse.json({ ok: true, stored: true, id: lead.id });
  } catch (err) {
    console.error("Failed to store lead:", err);
    return NextResponse.json({ ok: true, stored: false, reason: "database error" });
  }
}

export async function GET() {
  if (!isDbConfigured()) {
    return NextResponse.json({ configured: false, leads: [] });
  }
  try {
    const collection = await getLeadsCollection();
    if (!collection) return NextResponse.json({ configured: false, leads: [] });
    const docs = await collection.find({}).sort({ createdAt: -1 }).limit(200).toArray();
    const leads: Lead[] = docs.map((d) => ({
      id: str(d.id) || String(d._id),
      name: str(d.name),
      phone: str(d.phone),
      source: "WhatsApp",
      interest: str(d.interest),
      budgetPkr: typeof d.budgetPkr === "number" ? d.budgetPkr : 0,
      stage: (["New", "Contacted", "Viewing Booked", "Won", "Lost"].includes(str(d.stage))
        ? str(d.stage)
        : "New") as LeadStage,
      date: str(d.date),
      notes: str(d.notes),
    }));
    return NextResponse.json({ configured: true, leads });
  } catch (err) {
    console.error("Failed to read leads:", err);
    return NextResponse.json({ configured: true, leads: [] });
  }
}
