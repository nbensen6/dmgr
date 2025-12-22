import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bg3Classes } from "@/lib/db/schema";

export async function GET() {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const classes = await db.select().from(bg3Classes);

    return NextResponse.json({ classes });
  } catch (error) {
    console.error("Error fetching BG3 classes:", error);
    return NextResponse.json(
      { error: "Failed to fetch classes", details: String(error) },
      { status: 500 }
    );
  }
}
