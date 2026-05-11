import { NextResponse } from "next/server";

/**
 * Soft-hold endpoint.
 *
 * Production wiring (TODO):
 *   1. Persist a row in a `plot_holds` table: { plot_id, holder_email, expires_at }.
 *   2. Mark the plot as "held" in the canonical store; PLOTS list should be
 *      hydrated from the database, not the static lib/plots.ts file.
 *   3. Run a daily cron to expire stale holds and free the plots back up.
 *   4. Rate-limit by IP / email to avoid abuse.
 *
 * For now this returns a synthetic confirmation so the front-end flow can
 * be tested end-to-end.
 */
export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      plotIds?: string[];
      email?: string;
      phone?: string;
    };

    if (!body.plotIds?.length) {
      return NextResponse.json(
        { success: false, error: "Missing plotIds." },
        { status: 400 }
      );
    }
    if (!body.email && !body.phone) {
      return NextResponse.json(
        { success: false, error: "An email or phone number is required to hold a plot." },
        { status: 400 }
      );
    }

    const holdId = "HOLD-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const expiresAt = new Date(Date.now() + 72 * 60 * 60 * 1000).toISOString();

    // TODO: persist to database
    console.log("[hold] new hold", { holdId, ...body, expiresAt });

    return NextResponse.json({
      success: true,
      holdId,
      expiresAt,
      message:
        "Your selection is held for 72 hours. We'll text and email a confirmation shortly.",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request." },
      { status: 400 }
    );
  }
}
