import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

const DEMO_CONSULTATIONS = [
  {
    id: "demo-1",
    name: "Michael Torres",
    email: "m.torres@example.com",
    phone: "(312) 555-0234",
    practice_area: "Criminal Defense",
    description: "DUI charge, first offense",
    preferred_time: "Morning (8AM–12PM)",
    status: "new",
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-2",
    name: "Jennifer Park",
    email: "j.park@example.com",
    phone: "(312) 555-0567",
    practice_area: "Family Law",
    description: "Divorce proceedings, two children",
    preferred_time: "Evening (4PM–7PM)",
    status: "new",
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
];

const DEMO_LEADS = [
  {
    id: "demo-1",
    name: "Robert Kim",
    phone: "(312) 555-0789",
    issue_type: "Corporate Law",
    status: "new",
    created_at: new Date().toISOString(),
  },
];

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");

  if (!process.env.POSTGRES_URL) {
    if (type === "leads") return NextResponse.json({ data: DEMO_LEADS });
    return NextResponse.json({ data: DEMO_CONSULTATIONS });
  }

  try {
    const { sql } = await import("@vercel/postgres");

    if (type === "leads") {
      const { rows } = await sql`
        SELECT * FROM chatbot_leads ORDER BY created_at DESC LIMIT 50
      `;
      return NextResponse.json({ data: rows });
    }

    const { rows } = await sql`
      SELECT * FROM consultations ORDER BY created_at DESC LIMIT 50
    `;
    return NextResponse.json({ data: rows });
  } catch (error) {
    console.error("Admin API error:", error);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
