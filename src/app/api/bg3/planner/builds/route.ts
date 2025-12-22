import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bg3PlannerBuilds } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { nanoid } from "nanoid";
import { auth } from "@/lib/auth/config";

// POST - Create a new planner build
export async function POST(request: NextRequest) {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const session = await auth();
    const body = await request.json();

    const buildId = body.id || nanoid(10);
    const userId = session?.user?.id || null;

    // Set expiration for guest builds (30 days)
    const expiresAt = userId ? null : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    const buildData = {
      id: buildId,
      userId,
      name: body.name || "Untitled Build",
      raceId: body.raceId,
      backgroundId: body.backgroundId,
      origin: body.origin,
      abilityScores: body.abilityScores,
      skillProficiencies: body.skillProficiencies,
      levelProgression: body.levelProgression,
      equipment: body.equipment,
      updatedAt: new Date(),
      expiresAt,
    };

    // Try to update existing build first
    if (body.id) {
      const existing = await db
        .select()
        .from(bg3PlannerBuilds)
        .where(eq(bg3PlannerBuilds.id, body.id))
        .limit(1);

      if (existing.length > 0) {
        // Only allow updates by the owner or if it's a guest build
        if (existing[0].userId && existing[0].userId !== userId) {
          return NextResponse.json({ error: "Not authorized" }, { status: 403 });
        }

        await db
          .update(bg3PlannerBuilds)
          .set(buildData)
          .where(eq(bg3PlannerBuilds.id, body.id));

        return NextResponse.json({ id: body.id, message: "Build updated" });
      }
    }

    // Create new build
    await db.insert(bg3PlannerBuilds).values(buildData);

    return NextResponse.json({ id: buildId, message: "Build created" });
  } catch (error) {
    console.error("Error saving planner build:", error);
    return NextResponse.json(
      { error: "Failed to save build", details: String(error) },
      { status: 500 }
    );
  }
}

// GET - List user's builds
export async function GET() {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ builds: [] });
    }

    const builds = await db
      .select()
      .from(bg3PlannerBuilds)
      .where(eq(bg3PlannerBuilds.userId, session.user.id));

    return NextResponse.json({ builds });
  } catch (error) {
    console.error("Error fetching planner builds:", error);
    return NextResponse.json(
      { error: "Failed to fetch builds", details: String(error) },
      { status: 500 }
    );
  }
}
