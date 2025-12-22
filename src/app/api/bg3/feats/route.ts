import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bg3Feats } from "@/lib/db/schema";

export async function GET() {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const feats = await db.select().from(bg3Feats);

    return NextResponse.json({ feats });
  } catch (error) {
    console.error("Error fetching BG3 feats:", error);
    return NextResponse.json(
      { error: "Failed to fetch feats", details: String(error) },
      { status: 500 }
    );
  }
}
