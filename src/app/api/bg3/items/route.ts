import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bg3Items } from "@/lib/db/schema";
import { eq, ilike, and, or, SQL } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const { searchParams } = new URL(request.url);
    const slot = searchParams.get("slot");
    const rarity = searchParams.get("rarity");
    const act = searchParams.get("act");
    const search = searchParams.get("search");
    const type = searchParams.get("type");

    const conditions: SQL[] = [];

    if (slot) {
      conditions.push(eq(bg3Items.slot, slot));
    }

    if (rarity) {
      conditions.push(eq(bg3Items.rarity, rarity));
    }

    if (act) {
      const actNum = parseInt(act);
      if (!isNaN(actNum)) {
        conditions.push(eq(bg3Items.act, actNum));
      }
    }

    if (type) {
      conditions.push(eq(bg3Items.type, type));
    }

    if (search) {
      conditions.push(
        or(
          ilike(bg3Items.name, `%${search}%`),
          ilike(bg3Items.description, `%${search}%`)
        )!
      );
    }

    let query = db.select().from(bg3Items);

    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as typeof query;
    }

    const items = await query;

    return NextResponse.json({
      items,
      count: items.length,
    });
  } catch (error) {
    console.error("Error fetching BG3 items:", error);
    return NextResponse.json(
      { error: "Failed to fetch items", details: String(error) },
      { status: 500 }
    );
  }
}
