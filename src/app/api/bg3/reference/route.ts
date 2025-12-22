import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bg3Classes, bg3Subclasses, bg3Races, bg3Backgrounds, bg3Skills } from "@/lib/db/schema";
import { BG3_ORIGINS, BG3_PLAYSTYLES, BG3_DIFFICULTIES } from "@/lib/db/seed/bg3-data";

export async function GET() {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const [classes, subclasses, races, backgrounds, skills] = await Promise.all([
      db.select().from(bg3Classes),
      db.select().from(bg3Subclasses),
      db.select().from(bg3Races),
      db.select().from(bg3Backgrounds),
      db.select().from(bg3Skills),
    ]);

    // Group subclasses by class
    const classesWithSubclasses = classes.map((cls: typeof classes[number]) => ({
      ...cls,
      subclasses: subclasses.filter((sub: typeof subclasses[number]) => sub.classId === cls.id),
    }));

    return NextResponse.json({
      classes: classesWithSubclasses,
      races,
      backgrounds,
      skills,
      origins: BG3_ORIGINS,
      playstyles: BG3_PLAYSTYLES,
      difficulties: BG3_DIFFICULTIES,
    });
  } catch (error) {
    console.error("Error fetching BG3 reference data:", error);
    return NextResponse.json({
      error: "Failed to fetch reference data",
      details: String(error),
      stack: error instanceof Error ? error.stack : undefined
    }, { status: 500 });
  }
}
