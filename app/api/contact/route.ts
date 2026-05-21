import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, practice_area, description, preferred_time } = body;

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Name, email, and phone are required." },
        { status: 400 }
      );
    }

    // Save to Vercel Postgres if configured
    if (process.env.POSTGRES_URL) {
      const { sql } = await import("@vercel/postgres");
      await sql`
        INSERT INTO consultations (name, email, phone, practice_area, description, preferred_time)
        VALUES (${name}, ${email}, ${phone}, ${practice_area ?? null}, ${description ?? null}, ${preferred_time ?? null})
      `;
    }

    return NextResponse.json({
      success: true,
      message:
        "Your consultation request has been received. An attorney will contact you within one business day.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Failed to submit. Please try again or call (312) 555-0187." },
      { status: 500 }
    );
  }
}
