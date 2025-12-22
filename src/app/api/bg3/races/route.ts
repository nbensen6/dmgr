import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bg3Races } from "@/lib/db/schema";

export async function GET() {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const races = await db.select().from(bg3Races);

    return NextResponse.json({ races });
  } catch (error) {
    console.error("Error fetching BG3 races:", error);
    return NextResponse.json(
      { error: "Failed to fetch races", details: String(error) },
      { status: 500 }
    );
  }
}
