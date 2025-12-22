// Standalone script to import builds directly into the database
// Run with: npx tsx scripts/seed-imported-builds.ts

import * as dotenv from "dotenv";
import * as path from "path";

// Load .env.local first (has priority), then .env as fallback
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });
dotenv.config({ path: path.resolve(__dirname, "../.env") });
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { bg3Builds, bg3Classes, bg3Subclasses, bg3Races, bg3Backgrounds, bg3Skills, users } from "../src/lib/db/schema";
import { IMPORTED_BG3_BUILDS } from "../src/lib/db/seed/imported-bg3-builds";
import { BG3_CLASSES, BG3_SUBCLASSES, BG3_RACES, BG3_BACKGROUNDS, BG3_SKILLS } from "../src/lib/db/seed/bg3-data";

async function main() {
  console.log("🚀 Starting BG3 Build Import");
  console.log("============================\n");

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error("❌ DATABASE_URL not found in environment");
    process.exit(1);
  }

  console.log("📡 Connecting to database...");
  console.log(`   URL: ${databaseUrl.replace(/:[^:@]+@/, ':****@')}`);

  const pool = new Pool({
    connectionString: databaseUrl,
    ssl: databaseUrl.includes('sslmode=disable') ? false : { rejectUnauthorized: false },
  });

  const db = drizzle(pool);

  try {
    // Test connection
    console.log("   Testing connection...");
    await pool.query('SELECT 1');
    console.log("   ✓ Connected!\n");

    // Get or create system user
    console.log("👤 Finding or creating system user...");
    let systemUserId: string;

    const existingUsers = await db
      .select({ id: users.id })
      .from(users)
      .limit(1);

    if (existingUsers.length > 0) {
      systemUserId = existingUsers[0].id;
      console.log(`   Using existing user: ${systemUserId}`);
    } else {
      systemUserId = "system-user-bg3";
      await db.insert(users).values({
        id: systemUserId,
        name: "DMGr",
        email: "system@dmgr.dev",
      });
      console.log(`   Created system user: ${systemUserId}`);
    }

    // Seed reference data first
    console.log("\n📚 Seeding reference data...");

    // Classes
    for (const cls of BG3_CLASSES) {
      try {
        await db.insert(bg3Classes).values(cls).onConflictDoNothing();
      } catch (e) { /* ignore */ }
    }
    console.log(`   ✓ ${BG3_CLASSES.length} classes`);

    // Subclasses
    for (const sub of BG3_SUBCLASSES) {
      try {
        await db.insert(bg3Subclasses).values(sub).onConflictDoNothing();
      } catch (e) { /* ignore */ }
    }
    console.log(`   ✓ ${BG3_SUBCLASSES.length} subclasses`);

    // Races
    for (const race of BG3_RACES) {
      try {
        await db.insert(bg3Races).values(race).onConflictDoNothing();
      } catch (e) { /* ignore */ }
    }
    console.log(`   ✓ ${BG3_RACES.length} races`);

    // Backgrounds
    for (const bg of BG3_BACKGROUNDS) {
      try {
        await db.insert(bg3Backgrounds).values(bg).onConflictDoNothing();
      } catch (e) { /* ignore */ }
    }
    console.log(`   ✓ ${BG3_BACKGROUNDS.length} backgrounds`);

    // Skills
    for (const skill of BG3_SKILLS) {
      try {
        await db.insert(bg3Skills).values(skill).onConflictDoNothing();
      } catch (e) { /* ignore */ }
    }
    console.log(`   ✓ ${BG3_SKILLS.length} skills`);

    // Import builds
    console.log(`\n📦 Importing ${IMPORTED_BG3_BUILDS.length} builds...\n`);

    let success = 0;
    let skipped = 0;
    const errors: string[] = [];

    for (const build of IMPORTED_BG3_BUILDS) {
      try {
        const result = await db.insert(bg3Builds).values({
          ...build,
          authorId: systemUserId,
        }).onConflictDoNothing();

        success++;
        console.log(`   ✓ ${build.title}`);
      } catch (e: any) {
        const errorMsg = `${build.title}: ${e.message || String(e)}`;
        errors.push(errorMsg);
        // Show more detailed error for first failure
        if (errors.length === 1) {
          console.log(`   ✗ ${build.title}:`);
          console.log(`      ${e.message || String(e)}`);
          if (e.cause) console.log(`      Cause: ${e.cause.message || e.cause}`);
        } else {
          console.log(`   ✗ ${build.title}`);
        }
      }
    }

    console.log("\n============================");
    console.log("📊 Import Results:");
    console.log(`   ✓ Successfully imported: ${success}`);
    if (errors.length > 0) {
      console.log(`   ✗ Errors: ${errors.length}`);
      errors.slice(0, 5).forEach((e) => console.log(`      - ${e.slice(0, 100)}`));
    }
    console.log("\n✅ Import complete!");

    await pool.end();
  } catch (error) {
    console.error("❌ Import failed:", error);
    await pool.end();
    process.exit(1);
  }
}

main();
