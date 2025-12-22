import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bg3Builds, bg3Classes, bg3Subclasses, users, voteCounts } from "@/lib/db/schema";
import { eq, and, desc, asc, ilike, or, sql, SQL } from "drizzle-orm";
import type { BG3BuildListItem, PaginatedResponse } from "@/types/bg3";

export async function GET(request: NextRequest) {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const { searchParams } = new URL(request.url);

    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const sort = searchParams.get("sort") || "newest";
    const classFilter = searchParams.get("class");
    const subclassFilter = searchParams.get("subclass");
    const originFilter = searchParams.get("origin");
    const playstyleFilter = searchParams.get("playstyle");
    const difficultyFilter = searchParams.get("difficulty");
    const search = searchParams.get("search");

    const offset = (page - 1) * limit;

    // Build where conditions
    const conditions: SQL[] = [eq(bg3Builds.isPublic, true)];

    if (classFilter) {
      conditions.push(eq(bg3Builds.classId, classFilter));
    }
    if (subclassFilter) {
      conditions.push(eq(bg3Builds.subclassId, subclassFilter));
    }
    if (originFilter) {
      conditions.push(eq(bg3Builds.origin, originFilter));
    }
    if (playstyleFilter) {
      conditions.push(eq(bg3Builds.playstyle, playstyleFilter as "melee" | "ranged" | "caster" | "support" | "stealth" | "hybrid"));
    }
    if (difficultyFilter) {
      conditions.push(eq(bg3Builds.difficulty, difficultyFilter as "beginner" | "intermediate" | "advanced"));
    }
    if (search) {
      conditions.push(
        or(
          ilike(bg3Builds.title, `%${search}%`),
          ilike(bg3Builds.summary, `%${search}%`)
        )!
      );
    }

    const whereClause = and(...conditions);

    // Get total count
    const countResult = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(bg3Builds)
      .where(whereClause);
    const total = countResult[0]?.count || 0;

    // Build order clause
    let orderClause;
    switch (sort) {
      case "updated":
        orderClause = desc(bg3Builds.updatedAt);
        break;
      case "views":
        orderClause = desc(bg3Builds.viewCount);
        break;
      case "votes":
        // Will handle with join
        orderClause = desc(bg3Builds.createdAt);
        break;
      case "newest":
      default:
        orderClause = desc(bg3Builds.createdAt);
    }

    // Fetch builds with joins
    const builds = await db
      .select({
        id: bg3Builds.id,
        title: bg3Builds.title,
        slug: bg3Builds.slug,
        summary: bg3Builds.summary,
        classId: bg3Builds.classId,
        className: bg3Classes.name,
        classIcon: bg3Classes.iconUrl,
        subclassId: bg3Builds.subclassId,
        subclassName: bg3Subclasses.name,
        origin: bg3Builds.origin,
        playstyle: bg3Builds.playstyle,
        difficulty: bg3Builds.difficulty,
        tags: bg3Builds.tags,
        authorId: bg3Builds.authorId,
        authorName: users.name,
        authorImage: users.image,
        viewCount: bg3Builds.viewCount,
        createdAt: bg3Builds.createdAt,
        updatedAt: bg3Builds.updatedAt,
        voteScore: sql<number>`COALESCE(${voteCounts.score}, 0)`.as("vote_score"),
      })
      .from(bg3Builds)
      .leftJoin(bg3Classes, eq(bg3Builds.classId, bg3Classes.id))
      .leftJoin(bg3Subclasses, eq(bg3Builds.subclassId, bg3Subclasses.id))
      .leftJoin(users, eq(bg3Builds.authorId, users.id))
      .leftJoin(
        voteCounts,
        and(
          eq(voteCounts.targetType, "bg3_build"),
          eq(voteCounts.targetId, bg3Builds.id)
        )
      )
      .where(whereClause)
      .orderBy(sort === "votes" ? sql`vote_score DESC` : orderClause)
      .limit(limit)
      .offset(offset);

    const response: PaginatedResponse<BG3BuildListItem> = {
      items: builds.map((b: typeof builds[number]) => ({
        id: b.id,
        title: b.title,
        slug: b.slug,
        summary: b.summary,
        className: b.className,
        classIcon: b.classIcon,
        subclassName: b.subclassName,
        origin: b.origin,
        playstyle: b.playstyle,
        difficulty: b.difficulty,
        tags: b.tags as string[] | null,
        authorId: b.authorId,
        authorName: b.authorName,
        authorImage: b.authorImage,
        voteScore: b.voteScore || 0,
        viewCount: b.viewCount,
        createdAt: b.createdAt,
        updatedAt: b.updatedAt,
      })),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error fetching BG3 builds:", error);
    return NextResponse.json({ error: "Failed to fetch builds" }, { status: 500 });
  }
}
