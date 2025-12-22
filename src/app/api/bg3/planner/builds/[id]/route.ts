import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bg3PlannerBuilds } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/lib/auth/config";

// GET - Get a specific build
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const { id } = await params;

    const builds = await db
      .select()
      .from(bg3PlannerBuilds)
      .where(eq(bg3PlannerBuilds.id, id))
      .limit(1);

    if (builds.length === 0) {
      return NextResponse.json({ error: "Build not found" }, { status: 404 });
    }

    const build = builds[0];

    // Check if expired
    if (build.expiresAt && new Date(build.expiresAt) < new Date()) {
      return NextResponse.json({ error: "Build has expired" }, { status: 410 });
    }

    return NextResponse.json(build);
  } catch (error) {
    console.error("Error fetching planner build:", error);
    return NextResponse.json(
      { error: "Failed to fetch build", details: String(error) },
      { status: 500 }
    );
  }
}

// PUT - Update a build
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const { id } = await params;
    const session = await auth();
    const body = await request.json();

    // Check build exists
    const existing = await db
      .select()
      .from(bg3PlannerBuilds)
      .where(eq(bg3PlannerBuilds.id, id))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json({ error: "Build not found" }, { status: 404 });
    }

    // Only allow updates by the owner
    if (existing[0].userId && existing[0].userId !== session?.user?.id) {
      return NextResponse.json({ error: "Not authorized" }, { status: 403 });
    }

    await db
      .update(bg3PlannerBuilds)
      .set({
        name: body.name,
        raceId: body.raceId,
        backgroundId: body.backgroundId,
        origin: body.origin,
        abilityScores: body.abilityScores,
        skillProficiencies: body.skillProficiencies,
        levelProgression: body.levelProgression,
        equipment: body.equipment,
        updatedAt: new Date(),
      })
      .where(eq(bg3PlannerBuilds.id, id));

    return NextResponse.json({ message: "Build updated" });
  } catch (error) {
    console.error("Error updating planner build:", error);
    return NextResponse.json(
      { error: "Failed to update build", details: String(error) },
      { status: 500 }
    );
  }
}

// DELETE - Delete a build
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const { id } = await params;
    const session = await auth();

    // Check build exists
    const existing = await db
      .select()
      .from(bg3PlannerBuilds)
      .where(eq(bg3PlannerBuilds.id, id))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json({ error: "Build not found" }, { status: 404 });
    }

    // Only allow deletion by the owner
    if (existing[0].userId && existing[0].userId !== session?.user?.id) {
      return NextResponse.json({ error: "Not authorized" }, { status: 403 });
    }

    await db.delete(bg3PlannerBuilds).where(eq(bg3PlannerBuilds.id, id));

    return NextResponse.json({ message: "Build deleted" });
  } catch (error) {
    console.error("Error deleting planner build:", error);
    return NextResponse.json(
      { error: "Failed to delete build", details: String(error) },
      { status: 500 }
    );
  }
}
