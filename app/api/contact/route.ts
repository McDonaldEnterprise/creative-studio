import { services } from "@/lib/content";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INTERESTS = new Set([...services.map((service) => service.name), "Something else"]);

type Payload = {
  name?: unknown;
  email?: unknown;
  interest?: unknown;
  message?: unknown;
  company_website?: unknown;
};

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json({ ok: false, error: "The message did not send." }, { status: 403 });
  }

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 20_000) {
    return Response.json({ ok: false, error: "That note is too long." }, { status: 413 });
  }

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return Response.json({ ok: false, error: "The message did not send." }, { status: 400 });
  }

  if (typeof body.company_website === "string" && body.company_website.trim()) {
    return Response.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const interest = typeof body.interest === "string" ? body.interest.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 1 || name.length > 120) {
    return Response.json({ ok: false, error: "Add a name." }, { status: 400 });
  }
  if (!EMAIL.test(email) || email.length > 160) {
    return Response.json({ ok: false, error: "Check the email address." }, { status: 400 });
  }
  if (!INTERESTS.has(interest)) {
    return Response.json({ ok: false, error: "Choose what you need." }, { status: 400 });
  }
  if (message.length < 10 || message.length > 5000) {
    return Response.json({ ok: false, error: "Say a bit more about the project." }, { status: 400 });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    return Response.json(
      { ok: false, error: "The form is not switched on yet. Please try again later." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New project inquiry — ${site.brandName}`,
        from_name: site.brandName,
        name,
        email,
        replyto: email,
        interest,
        message,
      }),
      signal: AbortSignal.timeout(12_000),
    });
    const provider = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;
    if (!response.ok || provider?.success !== true) {
      const detail = (provider?.message ?? "").replaceAll(accessKey, "[key]").slice(0, 300);
      console.error("contact form provider failed", response.status, detail);
      return Response.json(
        { ok: false, error: "The message did not send. Try again in a moment." },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("contact form request failed", error instanceof Error ? error.message : "unknown");
    return Response.json(
      { ok: false, error: "The message did not send. Try again in a moment." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
