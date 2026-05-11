import { NextResponse } from "next/server";

/**
 * Notification endpoint.
 *
 * Production wiring (TODO):
 *   - SMS:   Twilio (`npm i twilio`) — send from a US long-code.
 *   - Email: Resend, Postmark, or SendGrid. Use a verified sending domain.
 *   - For families that prefer WhatsApp, integrate Twilio's WhatsApp API
 *     once an approved sender is provisioned.
 *
 * Templates:
 *   - reservation_hold   – "Asalamu Alaikum. We've held grave A2 for 72 hours…"
 *   - agreement_received – "Your agreement was submitted. Reference: AGR-…"
 *   - payment_received   – "Payment received. Tax receipt attached."
 */
export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      template?: string;
      to?: { email?: string; phone?: string };
      data?: Record<string, string | number>;
    };

    if (!body.template || !body.to) {
      return NextResponse.json(
        { success: false, error: "Missing template or recipient." },
        { status: 400 }
      );
    }

    // TODO: send via Twilio + Resend
    console.log("[notify] would send", body);

    return NextResponse.json({
      success: true,
      delivered: { sms: false, email: false },
      note: "Stub — wire Twilio + Resend.",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request." },
      { status: 400 }
    );
  }
}
