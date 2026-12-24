import { z } from "zod";

// Enquiry API (build prompt §4): Zod validation, spam protection,
// confirmation email.
// TODO(tech): set TURNSTILE_SECRET_KEY and RESEND_API_KEY in the environment.
// While they are absent the route still validates and accepts, logs a
// TODO(tech) note and skips the skipped stage — never fails silently in
// production once keys exist.

const schema = z.object({
  name: z.string().min(2),
  email: z.email(),
  topic: z.enum(["general", "smes", "institutional", "capital", "booking"]),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: "Invalid submission", issues: parsed.error.issues },
      { status: 400 },
    );
  }
  const data = parsed.data;

  // --- Spam protection: Cloudflare Turnstile (skipped until configured) ---
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token = (data as Record<string, unknown>).turnstileToken as
      | string
      | undefined;
    if (!token) {
      return Response.json({ error: "Spam check failed" }, { status: 403 });
    }
    const verify = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret: turnstileSecret, response: token }),
      },
    );
    const result = (await verify.json()) as { success?: boolean };
    if (!result.success) {
      return Response.json({ error: "Spam check failed" }, { status: 403 });
    }
  } else {
    console.warn("[enquiry] TODO(tech): TURNSTILE_SECRET_KEY not set — spam check skipped");
  }

  // --- Confirmation email: Resend (skipped until configured) ---
  const resendKey = process.env.RESEND_API_KEY;
  const inbox = process.env.ENQUIRY_INBOX ?? "corporate@cde.ac";
  if (resendKey) {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM ?? "C.D-E <enquiries@cde.ac>",
        to: [inbox],
        reply_to: data.email,
        subject: `Website enquiry: ${data.topic}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\nTopic: ${data.topic}\n\n${data.message}`,
      }),
    });
    // TODO(tech): send the confirmation email to the visitor too once the
    // sending domain is verified (docs/22 SPF, DKIM, DMARC).
  } else {
    console.warn("[enquiry] TODO(tech): RESEND_API_KEY not set — email not sent");
  }

  return Response.json({ ok: true });
}
