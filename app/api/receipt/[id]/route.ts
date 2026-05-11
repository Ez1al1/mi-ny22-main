import { NextResponse } from "next/server";

/**
 * Tax-deductible receipt download.
 *
 * Production wiring (TODO):
 *   1. Look up the donation / payment record by id.
 *   2. Verify the requester (signed link or session).
 *   3. Render a PDF receipt with EIN, board signatory, donor name, amount,
 *      and date — using a server-side PDF library (pdf-lib, puppeteer).
 *   4. Stream the PDF as the response with the correct Content-Type and
 *      Content-Disposition headers.
 *
 * For now we return a small text placeholder so the route is testable.
 */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const body = `MARKAZ E ISLAMI NEW YORK
Receipt placeholder for record ${id}

This is a stub. Replace with a generated PDF including:
  - 501(c)(3) status statement & EIN
  - Donor name & contact
  - Donation amount and date
  - Board signatory

Send: info@mi-ny.net | (516) 603-8112
`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `inline; filename="receipt-${id}.txt"`,
    },
  });
}
