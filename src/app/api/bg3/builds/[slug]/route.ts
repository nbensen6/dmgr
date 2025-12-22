import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bg3Builds, bg3Classes, bg3Subclasses, bg3Races, bg3Backgrounds, users, voteCounts, votes } from "@/lib/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { auth } from "@/lib/auth/config";
import type { BG3BuildDetail } from "@/types/bg3";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const { slug } = await params;
    const session = await auth();

    // Fetch build with all relations
    const builds = await db
      .select({
        id: bg3Builds.id,
        title: bg3Builds.title,
        slug: bg3Builds.slug,
        summary: bg3Builds.summary,
        authorId: bg3Builds.authorId,
        authorName: users.name,
        authorImage: users.image,
        classId: bg3Builds.classId,
        className: bg3Classes.name,
        classIcon: bg3Classes.iconUrl,
        subclassId: bg3Builds.subclassId,
        subclassName: bg3Subclasses.name,
        raceId: bg3Builds.raceId,
        raceName: bg3Races.name,
        backgroundId: bg3Builds.backgroundId,
        backgroundName: bg3Backgrounds.name,
        origin: bg3Builds.origin,
        abilityScores: bg3Builds.abilityScores,
        skillProficiencies: bg3Builds.skillProficiencies,
        levelProgression: bg3Builds.levelProgression,
        spellRecommendations: bg3Builds.spellRecommendations,
        equipment: bg3Builds.equipment,
        raceExplanation: bg3Builds.raceExplanation,
        abilityExplanation: bg3Builds.abilityExplanation,
        gameplayTips: bg3Builds.gameplayTips,
        playstyle: bg3Builds.playstyle,
        difficulty: bg3Builds.difficulty,
        tags: bg3Builds.tags,
        isMulticlass: bg3Builds.isMulticlass,
        multiclassInfo: bg3Builds.multiclassInfo,
        isPublic: bg3Builds.isPublic,
        isVerified: bg3Builds.isVerified,
        isFeatured: bg3Builds.isFeatured,
        patchVersion: bg3Builds.patchVersion,
        version: bg3Builds.version,
        viewCount: bg3Builds.viewCount,
        createdAt: bg3Builds.createdAt,
        updatedAt: bg3Builds.updatedAt,
        voteScore: sql<number>`COALESCE(${voteCounts.score}, 0)`.as("vote_score"),
      })
      .from(bg3Builds)
      .leftJoin(bg3Classes, eq(bg3Builds.classId, bg3Classes.id))
      .leftJoin(bg3Subclasses, eq(bg3Builds.subclassId, bg3Subclasses.id))
      .leftJoin(bg3Races, eq(bg3Builds.raceId, bg3Races.id))
      .leftJoin(bg3Backgrounds, eq(bg3Builds.backgroundId, bg3Backgrounds.id))
      .leftJoin(users, eq(bg3Builds.authorId, users.id))
      .leftJoin(
        voteCounts,
        and(
          eq(voteCounts.targetType, "bg3_build"),
          eq(voteCounts.targetId, bg3Builds.id)
        )
      )
      .where(eq(bg3Builds.slug, slug))
      .limit(1);

    if (builds.length === 0) {
      return NextResponse.json({ error: "Build not found" }, { status: 404 });
    }

    const build = builds[0];

    // Check if build is public or owned by user
    if (!build.isPublic && build.authorId !== session?.user?.id) {
      return NextResponse.json({ error: "Build not found" }, { status: 404 });
    }

    // Get user's vote if logged in
    let userVote = null;
    if (session?.user?.id) {
      const userVotes = await db
        .select({ value: votes.value })
        .from(votes)
        .where(
          and(
            eq(votes.userId, session.user.id),
            eq(votes.targetType, "bg3_build"),
            eq(votes.targetId, build.id)
          )
        )
        .limit(1);
      userVote = userVotes[0]?.value || null;
    }

    // Increment view count
    await db
      .update(bg3Builds)
      .set({ viewCount: sql`${bg3Builds.viewCount} + 1` })
      .where(eq(bg3Builds.id, build.id));

    const response: BG3BuildDetail = {
      id: build.id,
      title: build.title,
      slug: build.slug,
      summary: build.summary,
      authorId: build.authorId,
      authorName: build.authorName,
      authorImage: build.authorImage,
      classId: build.classId,
      className: build.className,
      classIcon: build.classIcon,
      subclassId: build.subclassId,
      subclassName: build.subclassName,
      raceId: build.raceId,
      raceName: build.raceName,
      backgroundId: build.backgroundId,
      backgroundName: build.backgroundName,
      origin: build.origin,
      abilityScores: build.abilityScores,
      skillProficiencies: build.skillProficiencies as string[] | null,
      levelProgression: build.levelProgression as BG3BuildDetail["levelProgression"],
      spellRecommendations: build.spellRecommendations as BG3BuildDetail["spellRecommendations"],
      equipment: build.equipment as BG3BuildDetail["equipment"],
      raceExplanation: build.raceExplanation,
      abilityExplanation: build.abilityExplanation,
      gameplayTips: build.gameplayTips,
      playstyle: build.playstyle,
      difficulty: build.difficulty,
      tags: build.tags as string[] | null,
      isMulticlass: build.isMulticlass || false,
      multiclassInfo: build.multiclassInfo as BG3BuildDetail["multiclassInfo"],
      isPublic: build.isPublic,
      isVerified: build.isVerified,
      isFeatured: build.isFeatured,
      patchVersion: build.patchVersion,
      version: build.version,
      viewCount: build.viewCount + 1,
      voteScore: build.voteScore || 0,
      userVote,
      createdAt: build.createdAt,
      updatedAt: build.updatedAt,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error fetching BG3 build:", error);
    return NextResponse.json({ error: "Failed to fetch build" }, { status: 500 });
  }
}
