import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import {
  bg3Classes,
  bg3Subclasses,
  bg3Races,
  bg3Backgrounds,
  bg3Skills,
  bg3Builds,
  bg3Items,
  bg3Spells,
  users,
} from "@/lib/db/schema";
import {
  BG3_CLASSES,
  BG3_SUBCLASSES,
  BG3_RACES,
  BG3_BACKGROUNDS,
  BG3_SKILLS,
  BG3_SAMPLE_BUILDS,
} from "@/lib/db/seed/bg3-data";
import { IMPORTED_BG3_BUILDS } from "@/lib/db/seed/imported-bg3-builds";
import { BG3_ITEMS } from "@/lib/db/seed/bg3-items";
import { BG3_SPELLS } from "@/lib/db/seed/bg3-spells";
import { eq } from "drizzle-orm";

// This is a development-only endpoint to seed BG3 data
export async function POST(request: NextRequest) {
  try {
    if (!db) {
      return NextResponse.json({ error: "Database not available" }, { status: 500 });
    }

    // Check for a secret key (basic protection)
    const { searchParams } = new URL(request.url);
    const secret = searchParams.get("secret");
    if (secret !== "seed-bg3-data") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const results = {
      classes: 0,
      subclasses: 0,
      races: 0,
      backgrounds: 0,
      skills: 0,
      builds: 0,
      items: 0,
      spells: 0,
    };
    const errors: string[] = [];

    // Seed Classes
    for (const cls of BG3_CLASSES) {
      try {
        await db.insert(bg3Classes).values(cls).onConflictDoNothing();
        results.classes++;
      } catch (e) {
        errors.push(`Class ${cls.name}: ${String(e)}`);
      }
    }

    // Seed Subclasses
    for (const sub of BG3_SUBCLASSES) {
      try {
        await db.insert(bg3Subclasses).values(sub).onConflictDoNothing();
        results.subclasses++;
      } catch (e) {
        errors.push(`Subclass ${sub.name}: ${String(e)}`);
      }
    }

    // Seed Races
    for (const race of BG3_RACES) {
      try {
        await db.insert(bg3Races).values(race).onConflictDoNothing();
        results.races++;
      } catch (e) {
        errors.push(`Race ${race.name}: ${String(e)}`);
      }
    }

    // Seed Backgrounds
    for (const bg of BG3_BACKGROUNDS) {
      try {
        await db.insert(bg3Backgrounds).values(bg).onConflictDoNothing();
        results.backgrounds++;
      } catch (e) {
        errors.push(`Background ${bg.name}: ${String(e)}`);
      }
    }

    // Seed Skills
    for (const skill of BG3_SKILLS) {
      try {
        await db.insert(bg3Skills).values(skill).onConflictDoNothing();
        results.skills++;
      } catch (e) {
        errors.push(`Skill ${skill.name}: ${String(e)}`);
      }
    }

    // Get or create a system user for sample builds
    let systemUserId: string;
    const existingUsers = await db
      .select({ id: users.id })
      .from(users)
      .limit(1);

    if (existingUsers.length > 0) {
      systemUserId = existingUsers[0].id;
    } else {
      // Create a placeholder system user
      systemUserId = "system-user-bg3";
      await db.insert(users).values({
        id: systemUserId,
        name: "DMGr",
        email: "system@dmgr.dev",
      }).onConflictDoNothing();
    }

    // Seed Sample Builds
    for (const build of BG3_SAMPLE_BUILDS) {
      try {
        await db.insert(bg3Builds).values({
          ...build,
          authorId: systemUserId,
        }).onConflictDoNothing();
        results.builds++;
      } catch (e) {
        errors.push(`Build ${build.title}: ${String(e)}`);
      }
    }

    // Seed Imported Builds from BG3 builds site (update existing builds)
    for (const build of IMPORTED_BG3_BUILDS) {
      try {
        await db.insert(bg3Builds).values({
          ...build,
          authorId: systemUserId,
        }).onConflictDoUpdate({
          target: bg3Builds.id,
          set: {
            levelProgression: build.levelProgression,
            equipment: build.equipment,
            abilityScores: build.abilityScores,
            summary: build.summary,
          },
        });
        results.builds++;
      } catch (e) {
        errors.push(`Imported Build ${build.title}: ${String(e)}`);
      }
    }

    // Seed Items
    for (const item of BG3_ITEMS) {
      try {
        await db.insert(bg3Items).values(item).onConflictDoNothing();
        results.items++;
      } catch (e) {
        errors.push(`Item ${item.name}: ${String(e)}`);
      }
    }

    // Seed Spells
    for (const spell of BG3_SPELLS) {
      try {
        await db.insert(bg3Spells).values(spell).onConflictDoNothing();
        results.spells++;
      } catch (e) {
        errors.push(`Spell ${spell.name}: ${String(e)}`);
      }
    }

    return NextResponse.json({
      success: true,
      message: "BG3 data seeded successfully",
      results,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error) {
    console.error("Error seeding BG3 data:", error);
    return NextResponse.json(
      { error: "Failed to seed data", details: String(error) },
      { status: 500 }
    );
  }
}
