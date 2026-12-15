import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const MAX = { name: 100, email: 200, type: 50, budget: 100, message: 5000 };

// Naive per-instance rate limit: 5 requests / 10 min / IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact API: RESEND_API_KEY or CONTACT_TO_EMAIL is missing");
    return NextResponse.json({ error: "Email is not configured.", code: "not_configured" }, { status: 500 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many requests. Try again later.", code: "rate_limited" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request.", code: "invalid_request" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (body.website) return NextResponse.json({ ok: true });

  const get = (k: keyof typeof MAX) => String(body[k] ?? "").trim().slice(0, MAX[k]);
  const name = get("name");
  const email = get("email");
  const type = get("type") || "Not sure yet";
  const budget = get("budget") || "-";
  const message = get("message");

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please fill in name, a valid email and a message.", code: "invalid_fields" }, { status: 400 });
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL ?? "La Petite Agency <onboarding@resend.dev>",
    to: [to],
    replyTo: email,
    subject: `New ${type} enquiry from ${name}`.replace(/[\r\n]+/g, " "),
    html: `
      <h2>New enquiry</h2>
      <p><b>Name:</b> ${esc(name)}<br/>
         <b>Email:</b> ${esc(email)}<br/>
         <b>Project type:</b> ${esc(type)}<br/>
         <b>Budget:</b> ${esc(budget)}</p>
      <p style="white-space:pre-wrap">${esc(message)}</p>`,
    text: `Name: ${name}\nEmail: ${email}\nProject type: ${type}\nBudget: ${budget}\n\n${message}`,
  });

  if (error) {
    console.error("Resend error:", error);
    return NextResponse.json({ error: "Could not send the message.", code: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
