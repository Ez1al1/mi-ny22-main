import { NextResponse } from "next/server";

/**
 * Checkout (Stripe Checkout Session).
 *
 * Production wiring (TODO):
 *   1. `npm i stripe` and `import Stripe from "stripe"`.
 *   2. Build `line_items` from the request body (grave + each add-on).
 *   3. For payment plans (>= 2 graves): use `payment_method_types: ["card"]`
 *      with `mode: "payment"` + scheduled invoices, or integrate Stripe
 *      Subscriptions / Affirm. Note: standard Stripe Checkout does NOT
 *      offer interest-free installments out of the box — verify the
 *      arrangement with finance before launch.
 *   4. Pass `metadata.holdId` so the webhook can mark the hold as paid.
 *   5. Set `STRIPE_SECRET_KEY` in env; verify webhook signatures.
 *
 * This stub returns a placeholder URL so the front end can be wired
 * before real keys are available.
 */
export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      holdId?: string;
      total?: number;
      paymentPlan?: boolean;
    };

    if (!body.total || body.total <= 0) {
      return NextResponse.json(
        { success: false, error: "Invalid total." },
        { status: 400 }
      );
    }

    // TODO: replace with Stripe.checkout.sessions.create(...)
    const fakeSessionId = "cs_test_" + Math.random().toString(36).slice(2, 12);
    const checkoutUrl = `/purchase-agreement?stub_session=${fakeSessionId}`;

    return NextResponse.json({
      success: true,
      sessionId: fakeSessionId,
      url: checkoutUrl,
      note:
        "Stub response — wire STRIPE_SECRET_KEY and replace this with stripe.checkout.sessions.create().",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request." },
      { status: 400 }
    );
  }
}
