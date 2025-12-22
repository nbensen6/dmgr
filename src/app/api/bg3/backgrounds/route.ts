import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bg3Backgrounds } from "@/lib/db/schema";

export async function GET() {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const backgrounds = await db.select().from(bg3Backgrounds);

    return NextResponse.json({ backgrounds });
  } catch (error) {
    console.error("Error fetching BG3 backgrounds:", error);
    return NextResponse.json(
      { error: "Failed to fetch backgrounds", details: String(error) },
      { status: 500 }
    );
  }
}
