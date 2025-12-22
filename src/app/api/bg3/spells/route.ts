import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bg3Spells } from "@/lib/db/schema";
import { eq, lte, sql, and, ilike, or } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const { searchParams } = new URL(request.url);
    const classFilter = searchParams.get("class"); // Filter by class name
    const maxLevel = searchParams.get("maxLevel"); // Max spell level
    const level = searchParams.get("level"); // Exact spell level
    const school = searchParams.get("school"); // School of magic
    const search = searchParams.get("search"); // Search by name

    const conditions = [];

    // Filter by class (check if class name is in the classes array)
    if (classFilter) {
      conditions.push(
        sql`${bg3Spells.classes}::jsonb @> ${JSON.stringify([classFilter.toLowerCase()])}::jsonb`
      );
    }

    // Filter by max spell level
    if (maxLevel) {
      conditions.push(lte(bg3Spells.level, parseInt(maxLevel)));
    }

    // Filter by exact spell level
    if (level) {
      conditions.push(eq(bg3Spells.level, parseInt(level)));
    }

    // Filter by school
    if (school) {
      conditions.push(eq(bg3Spells.school, school.toLowerCase()));
    }

    // Search by name
    if (search) {
      conditions.push(ilike(bg3Spells.name, `%${search}%`));
    }

    const spells = await db
      .select()
      .from(bg3Spells)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(bg3Spells.level, bg3Spells.name);

    return NextResponse.json({ spells, count: spells.length });
  } catch (error) {
    console.error("Error fetching BG3 spells:", error);
    return NextResponse.json(
      { error: "Failed to fetch spells", details: String(error) },
      { status: 500 }
    );
  }
}
