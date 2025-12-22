import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bg3Skills } from "@/lib/db/schema";

export async function GET() {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const skills = await db.select().from(bg3Skills);

    return NextResponse.json({ skills });
  } catch (error) {
    console.error("Error fetching BG3 skills:", error);
    return NextResponse.json(
      { error: "Failed to fetch skills", details: String(error) },
      { status: 500 }
    );
  }
}
