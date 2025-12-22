import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bg3Builds, comments, users } from "@/lib/db/schema";
import { eq, and, isNull, desc } from "drizzle-orm";
import { auth } from "@/lib/auth/config";
import { randomUUID } from "crypto";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    const { slug } = await params;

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

    // Fetch top-level comments with author info
    const topLevelComments = await db
      .select({
        id: comments.id,
        authorId: comments.authorId,
        authorName: users.name,
        authorImage: users.image,
        content: comments.content,
        isEdited: comments.isEdited,
        isDeleted: comments.isDeleted,
        createdAt: comments.createdAt,
        updatedAt: comments.updatedAt,
      })
      .from(comments)
      .leftJoin(users, eq(comments.authorId, users.id))
      .where(
        and(
          eq(comments.targetType, "bg3_build"),
          eq(comments.targetId, buildId),
          isNull(comments.parentId)
        )
      )
      .orderBy(desc(comments.createdAt));

    // Fetch replies for each top-level comment
    const commentsWithReplies = await Promise.all(
      topLevelComments.map(async (comment: typeof topLevelComments[number]) => {
        const replies = await db
          .select({
            id: comments.id,
            authorId: comments.authorId,
            authorName: users.name,
            authorImage: users.image,
            content: comments.content,
            isEdited: comments.isEdited,
            isDeleted: comments.isDeleted,
            createdAt: comments.createdAt,
            updatedAt: comments.updatedAt,
          })
          .from(comments)
          .leftJoin(users, eq(comments.authorId, users.id))
          .where(eq(comments.parentId, comment.id))
          .orderBy(comments.createdAt);

        return {
          ...comment,
          replies,
        };
      })
    );

    return NextResponse.json({ comments: commentsWithReplies });
  } catch (error) {
    console.error("Error fetching comments:", error);
    return NextResponse.json({ error: "Failed to fetch comments" }, { status: 500 });
  }
}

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
    const { content, parentId } = body;

    if (!content || content.trim().length === 0) {
      return NextResponse.json({ error: "Comment content required" }, { status: 400 });
    }

    if (content.length > 2000) {
      return NextResponse.json({ error: "Comment too long (max 2000 characters)" }, { status: 400 });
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
    const commentId = randomUUID();

    // If parentId provided, verify it exists
    if (parentId) {
      const parentComments = await db
        .select({ id: comments.id })
        .from(comments)
        .where(eq(comments.id, parentId))
        .limit(1);

      if (parentComments.length === 0) {
        return NextResponse.json({ error: "Parent comment not found" }, { status: 404 });
      }
    }

    await db.insert(comments).values({
      id: commentId,
      authorId: session.user.id,
      targetType: "bg3_build",
      targetId: buildId,
      parentId: parentId || null,
      content: content.trim(),
    });

    // Fetch the created comment with author info
    const createdComments = await db
      .select({
        id: comments.id,
        authorId: comments.authorId,
        authorName: users.name,
        authorImage: users.image,
        content: comments.content,
        isEdited: comments.isEdited,
        isDeleted: comments.isDeleted,
        createdAt: comments.createdAt,
        updatedAt: comments.updatedAt,
      })
      .from(comments)
      .leftJoin(users, eq(comments.authorId, users.id))
      .where(eq(comments.id, commentId))
      .limit(1);

    return NextResponse.json({ comment: createdComments[0] });
  } catch (error) {
    console.error("Error creating comment:", error);
    return NextResponse.json({ error: "Failed to create comment" }, { status: 500 });
  }
}
