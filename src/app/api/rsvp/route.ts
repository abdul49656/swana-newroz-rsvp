import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const data = await req.json();

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;

  if (!scriptUrl) {
    // Dev mode: log and succeed without storage
    console.log("[RSVP] Submission (no Google Script URL configured):", JSON.stringify(data, null, 2));
    return NextResponse.json({ success: true, note: "No storage configured" });
  }

  try {
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      console.error("[RSVP] Google Script error:", res.status, await res.text());
      return NextResponse.json({ error: "Storage failed" }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[RSVP] Fetch error:", err);
    return NextResponse.json({ error: "Network error" }, { status: 500 });
  }
}
