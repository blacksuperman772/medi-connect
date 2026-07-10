import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { buildDioSystemPrompt } from "@/lib/dio/prompt";
import { parseDioResponse } from "@/lib/dio/parser";
import { mockDioReply } from "@/lib/dio/mock";

const BodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(4000),
      })
    )
    .min(1)
    .max(60),
  profile: z
    .object({
      fullName: z.string().optional(),
      age: z.number().optional(),
      city: z.string().optional(),
      country: z.string().optional(),
      emergencyNumber: z.string().optional(),
      allergies: z.array(z.string()).optional(),
      chronicConditions: z.array(z.string()).optional(),
      currentMedications: z.array(z.string()).optional(),
    })
    .optional(),
});

async function callOpenAI(system: string, messages: { role: string; content: string }[]) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error("missing openai key");
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model: "gpt-4o-mini", temperature: 0.7, max_tokens: 500, messages: [{ role: "system", content: system }, ...messages] }),
  });
  if (!res.ok) throw new Error(`OpenAI ${res.status}`);
  const data = await res.json();
  const raw = data.choices?.[0]?.message?.content ?? "";
  if (!raw) throw new Error("Empty completion");
  return raw;
}

async function callClaude(system: string, messages: { role: string; content: string }[]) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new Error("missing anthropic key");
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", temperature: 0.7, max_tokens: 500, system, messages }),
  });
  if (!res.ok) throw new Error(`Claude ${res.status}`);
  const data = await res.json();
  const raw = data?.content?.[0]?.text ?? "";
  if (!raw) throw new Error("Empty completion");
  return raw;
}

export async function POST(req: NextRequest) {
  let body: z.infer<typeof BodySchema>;
  try {
    body = BodySchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const profile = body.profile ?? {};
  const system = buildDioSystemPrompt({
    fullName: profile.fullName,
    age: profile.age,
    city: profile.city,
    country: profile.country,
    emergencyNumber: profile.emergencyNumber,
    allergies: profile.allergies,
    chronicConditions: profile.chronicConditions,
    currentMedications: profile.currentMedications,
  });

  const messages = body.messages.map((m) => ({ role: m.role, content: m.content }));

  let raw = "";
  let engine = "demo";

  // Try preferred primary provider.
  const primary = (process.env.DIO_PRIMARY_PROVIDER || "").toLowerCase();
  const providers = [
    primary === "claude" ? callClaude : primary === "openai" ? callOpenAI : null,
    ...(primary === "claude" ? [callOpenAI] : primary === "openai" ? [callClaude] : primary ? [] : [callOpenAI, callClaude]),
  ].filter(Boolean) as Array<(system: string, messages: { role: string; content: string }[]) => Promise<string>>;

  for (const provider of providers) {
    try {
      raw = await provider(system, messages);
      engine = provider === callClaude ? "claude" : provider === callOpenAI ? "gpt-4o-mini" : "fallback";
      break;
    } catch {
      // continue to next provider
    }
  }

  if (typeof raw === "undefined" || raw === "") {
    raw = mockDioReply(messages, profile.fullName ?? "there", profile.emergencyNumber ?? "your local emergency number");
  }

  const { content, markers } = parseDioResponse(raw);
  return NextResponse.json({ content, markers, engine });
}
