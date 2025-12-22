import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bg3Builds, votes, voteCounts } from "@/lib/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { auth } from "@/lib/auth/config";
import { randomUUID } from "crypto";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { slug } = await params;
    const body = await request.json();
    const { value } = body;

    if (value !== 1 && value !== -1 && value !== 0) {
      return NextResponse.json({ error: "Invalid vote value" }, { status: 400 });
    }

    // Get build ID from slug
    const builds = await db
      .select({ id: bg3Builds.id })
      .from(bg3Builds)
      .where(eq(bg3Builds.slug, slug))
      .limit(1);

    if (builds.length === 0) {
      return NextResponse.json({ error: "Build not found" }, { status: 404 });
    }

    const buildId = builds[0].id;
    const userId = session.user.id;

    // Check for existing vote
    const existingVotes = await db
      .select()
      .from(votes)
      .where(
        and(
          eq(votes.userId, userId),
          eq(votes.targetType, "bg3_build"),
          eq(votes.targetId, buildId)
        )
      )
      .limit(1);

    const existingVote = existingVotes[0];

    if (value === 0) {
      // Remove vote
      if (existingVote) {
        await db
          .delete(votes)
          .where(eq(votes.id, existingVote.id));
      }
    } else if (existingVote) {
      // Update existing vote
      await db
        .update(votes)
        .set({ value })
        .where(eq(votes.id, existingVote.id));
    } else {
      // Create new vote
      await db.insert(votes).values({
        id: randomUUID(),
        userId,
        targetType: "bg3_build",
        targetId: buildId,
        value,
      });
    }

    // Recalculate vote counts
    const voteStats = await db
      .select({
        upvotes: sql<number>`SUM(CASE WHEN value = 1 THEN 1 ELSE 0 END)::int`,
        downvotes: sql<number>`SUM(CASE WHEN value = -1 THEN 1 ELSE 0 END)::int`,
      })
      .from(votes)
      .where(
        and(
          eq(votes.targetType, "bg3_build"),
          eq(votes.targetId, buildId)
        )
      );

    const upvotes = voteStats[0]?.upvotes || 0;
    const downvotes = voteStats[0]?.downvotes || 0;
    const score = upvotes - downvotes;

    // Upsert vote counts
    await db
      .insert(voteCounts)
      .values({
        targetType: "bg3_build",
        targetId: buildId,
        upvotes,
        downvotes,
        score,
      })
      .onConflictDoUpdate({
        target: [voteCounts.targetType, voteCounts.targetId],
        set: {
          upvotes,
          downvotes,
          score,
          updatedAt: new Date(),
        },
      });

    return NextResponse.json({
      success: true,
      voteScore: score,
      userVote: value === 0 ? null : value,
    });
  } catch (error) {
    console.error("Error voting on BG3 build:", error);
    return NextResponse.json({ error: "Failed to vote" }, { status: 500 });
  }
}
