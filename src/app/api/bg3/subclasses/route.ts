import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bg3Subclasses } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const { searchParams } = new URL(request.url);
    const classId = searchParams.get("classId");

    let query = db.select().from(bg3Subclasses);

    if (classId) {
      query = query.where(eq(bg3Subclasses.classId, classId)) as typeof query;
    }

    const subclasses = await query;

    return NextResponse.json({ subclasses });
  } catch (error) {
    console.error("Error fetching BG3 subclasses:", error);
    return NextResponse.json(
      { error: "Failed to fetch subclasses", details: String(error) },
      { status: 500 }
    );
  }
}
