// Script to import builds from the BG3 builds site into DMGR
// Run with: npx tsx scripts/import-bg3-builds.ts

import * as fs from "fs";
import * as path from "path";

const BG3_SITE_PATH = "C:/Users/nbens/Desktop/Main Folder/bg3/bg3-builds-site/index.html";

interface BuildGearData {
  name: string;
  icon: string;
  role: string;
  items: string[];
}

interface ExtractedBuild {
  id: string;
  title: string;
  slug: string;
  summary: string;
  icon: string;
  role: string;
  classId: string | null;
  subclassId: string | null;
  raceId: string | null;
  backgroundId: string | null;
  origin: string | null;
  abilityScores: {
    strength: number;
    dexterity: number;
    constitution: number;
    intelligence: number;
    wisdom: number;
    charisma: number;
  } | null;
  levelProgression: Array<{
    level: number;
    class?: string;
    subclass?: string;
    features?: string[];
    notes?: string;
  }>;
  equipment: {
    act3: Array<{ slot: string; itemName: string; notes?: string }>;
  };
  gameplayTips: string;
  playstyle: "melee" | "ranged" | "caster" | "support" | "stealth" | "hybrid";
  difficulty: "beginner" | "intermediate" | "advanced";
  tags: string[];
  isMulticlass: boolean;
  multiclassInfo: { classes: Array<{ classId: string; levels: number }> } | null;
}

// Role to playstyle mapping
function roleToPlaystyle(role: string): "melee" | "ranged" | "caster" | "support" | "stealth" | "hybrid" {
  const roleLower = role.toLowerCase();
  if (roleLower.includes("tank") || roleLower.includes("melee") || roleLower.includes("striker") || roleLower.includes("unarmed")) return "melee";
  if (roleLower.includes("ranged") || roleLower.includes("archer")) return "ranged";
  if (roleLower.includes("caster") || roleLower.includes("aoe") || roleLower.includes("dot") || roleLower.includes("blaster")) return "caster";
  if (roleLower.includes("support") || roleLower.includes("healer") || roleLower.includes("defensive") || roleLower.includes("control")) return "support";
  if (roleLower.includes("stealth")) return "stealth";
  return "hybrid";
}

// Map class names to class IDs
const classNameToId: Record<string, string> = {
  "barbarian": "barbarian",
  "bard": "bard",
  "cleric": "cleric",
  "druid": "druid",
  "fighter": "fighter",
  "monk": "monk",
  "paladin": "paladin",
  "ranger": "ranger",
  "rogue": "rogue",
  "sorcerer": "sorcerer",
  "warlock": "warlock",
  "wizard": "wizard",
};

// Map subclass keywords to subclass IDs
const subclassKeywords: Record<string, string> = {
  "berserker": "berserker",
  "wildheart": "wildheart",
  "wild magic barbarian": "wild-magic-barbarian",
  "college of lore": "college-of-lore",
  "college of valour": "college-of-valour",
  "college of swords": "college-of-swords",
  "life domain": "life-domain",
  "life cleric": "life-domain",
  "light domain": "light-domain",
  "light cleric": "light-domain",
  "trickery domain": "trickery-domain",
  "knowledge domain": "knowledge-domain",
  "nature domain": "nature-domain",
  "tempest domain": "tempest-domain",
  "tempest cleric": "tempest-domain",
  "war domain": "war-domain",
  "war cleric": "war-domain",
  "circle of the land": "circle-of-the-land",
  "land warden": "circle-of-the-land",
  "circle of the moon": "circle-of-the-moon",
  "circle of spores": "circle-of-spores",
  "sporekeeper": "circle-of-spores",
  "battle master": "battle-master",
  "eldritch knight": "eldritch-knight",
  "champion": "champion",
  "way of the open hand": "way-of-the-open-hand",
  "open hand": "way-of-the-open-hand",
  "way of shadow": "way-of-shadow",
  "way of the four elements": "way-of-the-four-elements",
  "oath of devotion": "oath-of-devotion",
  "oath of the ancients": "oath-of-the-ancients",
  "oath of vengeance": "oath-of-vengeance",
  "oathbreaker": "oathbreaker",
  "beast master": "beast-master",
  "hunter": "hunter",
  "gloom stalker": "gloom-stalker",
  "gloomstalker": "gloom-stalker",
  "thief": "thief",
  "arcane trickster": "arcane-trickster",
  "assassin": "assassin",
  "draconic bloodline": "draconic-bloodline",
  "draconic": "draconic-bloodline",
  "wild magic sorcerer": "wild-magic-sorcerer",
  "storm sorcery": "storm-sorcery",
  "the fiend": "the-fiend",
  "fiend": "the-fiend",
  "the great old one": "the-great-old-one",
  "great old one": "the-great-old-one",
  "the archfey": "the-archfey",
  "archfey": "the-archfey",
  "abjuration": "abjuration",
  "conjuration": "conjuration",
  "divination": "divination",
  "enchantment": "enchantment",
  "evocation": "evocation",
  "illusion": "illusion",
  "necromancy": "necromancy",
  "transmutation": "transmutation",
  "stars druid": "circle-of-the-land", // Stars would be circle of the land
};

// Build-specific class/subclass mappings based on known builds
const buildClassMapping: Record<string, { classId: string; subclassId?: string; isMulticlass: boolean; multiclassInfo?: { classes: Array<{ classId: string; levels: number }> } }> = {
  "giant-barbarian": { classId: "barbarian", subclassId: "berserker", isMulticlass: true, multiclassInfo: { classes: [{ classId: "barbarian", levels: 6 }, { classId: "fighter", levels: 4 }, { classId: "rogue", levels: 2 }] } },
  "ice-sorcerer": { classId: "sorcerer", subclassId: "draconic-bloodline", isMulticlass: false },
  "stealth-archer": { classId: "ranger", subclassId: "gloom-stalker", isMulticlass: true, multiclassInfo: { classes: [{ classId: "ranger", levels: 5 }, { classId: "rogue", levels: 4 }, { classId: "fighter", levels: 2 }, { classId: "cleric", levels: 1 }] } },
  "battle-master": { classId: "fighter", subclassId: "battle-master", isMulticlass: false },
  "tavern-brawler": { classId: "monk", subclassId: "way-of-the-open-hand", isMulticlass: true, multiclassInfo: { classes: [{ classId: "monk", levels: 8 }, { classId: "rogue", levels: 3 }, { classId: "fighter", levels: 1 }] } },
  "savage-striker": { classId: "barbarian", subclassId: "berserker", isMulticlass: true, multiclassInfo: { classes: [{ classId: "barbarian", levels: 5 }, { classId: "rogue", levels: 5 }, { classId: "fighter", levels: 2 }] } },
  "gloom-weaver": { classId: "ranger", subclassId: "gloom-stalker", isMulticlass: true, multiclassInfo: { classes: [{ classId: "ranger", levels: 5 }, { classId: "rogue", levels: 4 }, { classId: "paladin", levels: 3 }] } },
  "land-warden": { classId: "druid", subclassId: "circle-of-the-land", isMulticlass: false },
  "poison-sporekeeper": { classId: "druid", subclassId: "circle-of-spores", isMulticlass: false },
  "death-reaper": { classId: "wizard", subclassId: "necromancy", isMulticlass: true, multiclassInfo: { classes: [{ classId: "wizard", levels: 6 }, { classId: "cleric", levels: 6 }] } },
  "light-cleric": { classId: "cleric", subclassId: "light-domain", isMulticlass: false },
  "tempest-cleric": { classId: "cleric", subclassId: "tempest-domain", isMulticlass: false },
  "life-cleric": { classId: "cleric", subclassId: "life-domain", isMulticlass: false },
  "stars-druid": { classId: "druid", subclassId: "circle-of-the-land", isMulticlass: false },
  "starswarm": { classId: "druid", subclassId: "circle-of-spores", isMulticlass: true, multiclassInfo: { classes: [{ classId: "druid", levels: 6 }, { classId: "ranger", levels: 3 }, { classId: "rogue", levels: 3 }] } },
  "arcane-archer": { classId: "fighter", subclassId: "eldritch-knight", isMulticlass: true, multiclassInfo: { classes: [{ classId: "fighter", levels: 8 }, { classId: "rogue", levels: 4 }] } },
  "god-blade": { classId: "sorcerer", subclassId: "draconic-bloodline", isMulticlass: true, multiclassInfo: { classes: [{ classId: "sorcerer", levels: 6 }, { classId: "paladin", levels: 2 }, { classId: "warlock", levels: 4 }] } },
  "hexwing-phantom": { classId: "warlock", subclassId: "the-archfey", isMulticlass: true, multiclassInfo: { classes: [{ classId: "warlock", levels: 5 }, { classId: "sorcerer", levels: 4 }, { classId: "paladin", levels: 3 }] } },
  "lightning-ek": { classId: "fighter", subclassId: "eldritch-knight", isMulticlass: true, multiclassInfo: { classes: [{ classId: "fighter", levels: 8 }, { classId: "cleric", levels: 2 }, { classId: "wizard", levels: 2 }] } },
  "magic-missile": { classId: "sorcerer", subclassId: "evocation", isMulticlass: true, multiclassInfo: { classes: [{ classId: "sorcerer", levels: 6 }, { classId: "wizard", levels: 6 }] } },
  "open-hand-monk": { classId: "monk", subclassId: "way-of-the-open-hand", isMulticlass: false },
  "beast-master": { classId: "ranger", subclassId: "beast-master", isMulticlass: true, multiclassInfo: { classes: [{ classId: "ranger", levels: 5 }, { classId: "rogue", levels: 4 }, { classId: "fighter", levels: 3 }] } },
  "gloomstalker": { classId: "ranger", subclassId: "gloom-stalker", isMulticlass: true, multiclassInfo: { classes: [{ classId: "ranger", levels: 5 }, { classId: "rogue", levels: 4 }, { classId: "fighter", levels: 3 }] } },
  "dark-knight": { classId: "paladin", subclassId: "oathbreaker", isMulticlass: true, multiclassInfo: { classes: [{ classId: "paladin", levels: 6 }, { classId: "sorcerer", levels: 6 }] } },
  "swashbuckler": { classId: "rogue", subclassId: "thief", isMulticlass: true, multiclassInfo: { classes: [{ classId: "rogue", levels: 5 }, { classId: "fighter", levels: 5 }, { classId: "ranger", levels: 2 }] } },
  "draconic-crown": { classId: "sorcerer", subclassId: "draconic-bloodline", isMulticlass: true, multiclassInfo: { classes: [{ classId: "sorcerer", levels: 6 }, { classId: "paladin", levels: 2 }, { classId: "bard", levels: 4 }] } },
  "sorlock": { classId: "sorcerer", subclassId: "draconic-bloodline", isMulticlass: true, multiclassInfo: { classes: [{ classId: "sorcerer", levels: 6 }, { classId: "warlock", levels: 5 }, { classId: "paladin", levels: 1 }] } },
};

// Difficulty mapping based on build complexity
const buildDifficulty: Record<string, "beginner" | "intermediate" | "advanced"> = {
  "battle-master": "beginner",
  "light-cleric": "beginner",
  "life-cleric": "beginner",
  "tempest-cleric": "beginner",
  "open-hand-monk": "beginner",
  "land-warden": "intermediate",
  "ice-sorcerer": "intermediate",
  "poison-sporekeeper": "intermediate",
  "stars-druid": "intermediate",
  "giant-barbarian": "intermediate",
  "stealth-archer": "advanced",
  "tavern-brawler": "advanced",
  "savage-striker": "advanced",
  "gloom-weaver": "advanced",
  "death-reaper": "advanced",
  "starswarm": "advanced",
  "arcane-archer": "advanced",
  "god-blade": "advanced",
  "hexwing-phantom": "advanced",
  "lightning-ek": "advanced",
  "magic-missile": "intermediate",
  "beast-master": "intermediate",
  "gloomstalker": "advanced",
  "dark-knight": "advanced",
  "swashbuckler": "intermediate",
  "draconic-crown": "advanced",
  "sorlock": "advanced",
};

function extractBuildGearObject(html: string): Record<string, BuildGearData> {
  // Find the buildGear object in the HTML
  const buildGearMatch = html.match(/const buildGear = \{([^;]+)\};/s);
  if (!buildGearMatch) {
    throw new Error("Could not find buildGear object in HTML");
  }

  // Parse the object manually (it's not valid JSON due to no quotes on keys)
  const buildGear: Record<string, BuildGearData> = {};
  const content = buildGearMatch[1];

  // Match each build entry
  const buildPattern = /'([^']+)':\s*\{([^}]+)\}/g;
  let match;

  while ((match = buildPattern.exec(content)) !== null) {
    const buildId = match[1];
    const buildContent = match[2];

    // Extract name
    const nameMatch = buildContent.match(/name:\s*'([^']+)'/);
    // Extract icon
    const iconMatch = buildContent.match(/icon:\s*'([^']+)'/);
    // Extract role
    const roleMatch = buildContent.match(/role:\s*'([^']+)'/);
    // Extract items array
    const itemsMatch = buildContent.match(/items:\s*\[([^\]]+)\]/);

    if (nameMatch && iconMatch && roleMatch && itemsMatch) {
      const items = itemsMatch[1]
        .split(",")
        .map((item) => item.trim().replace(/^['"]|['"]$/g, ""))
        .filter((item) => item.length > 0);

      buildGear[buildId] = {
        name: nameMatch[1],
        icon: iconMatch[1],
        role: roleMatch[1],
        items: items,
      };
    }
  }

  return buildGear;
}

function extractBuildHtmlContent(html: string, buildId: string): string | null {
  // Find the build div
  const buildDivPattern = new RegExp(`<div class="build" id="${buildId}">([\\s\\S]*?)(?=<div class="build" id="|$)`, "i");
  const match = html.match(buildDivPattern);
  if (match) {
    return match[1];
  }
  return null;
}

function extractAbilityScores(buildHtml: string): { strength: number; dexterity: number; constitution: number; intelligence: number; wisdom: number; charisma: number } | null {
  // Look for ability score table (STR, DEX, CON, INT, WIS, CHA row)
  const tablePattern = /<tr>\s*<th>STR<\/th>\s*<th>DEX<\/th>\s*<th>CON<\/th>\s*<th>INT<\/th>\s*<th>WIS<\/th>\s*<th>CHA<\/th>\s*<\/tr>\s*<tr>\s*<td>(\d+)<\/td>\s*<td>(\d+)<\/td>\s*<td>(\d+)<\/td>\s*<td>(\d+)<\/td>\s*<td>(\d+)<\/td>\s*<td>(\d+)<\/td>/i;
  const match = buildHtml.match(tablePattern);

  if (match) {
    return {
      strength: parseInt(match[1]),
      dexterity: parseInt(match[2]),
      constitution: parseInt(match[3]),
      intelligence: parseInt(match[4]),
      wisdom: parseInt(match[5]),
      charisma: parseInt(match[6]),
    };
  }
  return null;
}

function extractOverview(buildHtml: string): string {
  // Extract build overview section
  const overviewPattern = /<h2>[^<]*Build Overview[^<]*<\/h2>\s*<ul>([\s\S]*?)<\/ul>/i;
  const match = buildHtml.match(overviewPattern);

  if (match) {
    // Clean up the HTML and convert to plain text
    const listItems = match[1].match(/<li>([^<]+)<\/li>/g);
    if (listItems) {
      return listItems
        .map((item) => item.replace(/<\/?li>/g, "").trim())
        .join(" • ");
    }
  }
  return "";
}

function extractClassProgression(buildHtml: string): Array<{ level: number; class?: string; features?: string[]; notes?: string }> {
  const progression: Array<{ level: number; class?: string; features?: string[]; notes?: string }> = [];

  // Look for class progression table
  const tablePattern = /<h2>[^<]*Class Progression[^<]*<\/h2>[\s\S]*?<table>([\s\S]*?)<\/table>/i;
  const tableMatch = buildHtml.match(tablePattern);

  if (tableMatch) {
    const rowPattern = /<tr>\s*<td>(\d+)[^<]*<\/td>\s*<td>([^<]+)<\/td>\s*<td>([^<]+)<\/td>\s*<\/tr>/gi;
    let rowMatch;

    while ((rowMatch = rowPattern.exec(tableMatch[1])) !== null) {
      const level = parseInt(rowMatch[1]);
      const className = rowMatch[2].replace(/<[^>]+>/g, "").trim();
      const notes = rowMatch[3].replace(/<[^>]+>/g, "").trim();

      progression.push({
        level,
        class: className,
        notes,
      });
    }
  }

  // If no progression found, create default 12 levels
  if (progression.length === 0) {
    for (let i = 1; i <= 12; i++) {
      progression.push({ level: i });
    }
  }

  return progression;
}

function generateTags(buildData: BuildGearData, role: string): string[] {
  const tags: string[] = [];

  // Add role as tag
  tags.push(role);

  // Add common tags based on items
  const itemsLower = buildData.items.map((i) => i.toLowerCase()).join(" ");

  if (itemsLower.includes("helldusk")) tags.push("Helldusk");
  if (itemsLower.includes("bow") || itemsLower.includes("crossbow")) tags.push("Archery");
  if (itemsLower.includes("gloves of soul catching") || itemsLower.includes("tavern brawler")) tags.push("Unarmed");
  if (itemsLower.includes("markoheshkir")) tags.push("Staff");
  if (itemsLower.includes("killer's sweetheart")) tags.push("Critical Hits");
  if (itemsLower.includes("elixir")) tags.push("Elixir Build");

  return tags;
}

function createBuildFromData(
  buildId: string,
  gearData: BuildGearData,
  buildHtml: string | null
): ExtractedBuild {
  const classInfo = buildClassMapping[buildId] || { classId: null, isMulticlass: false };
  const overview = buildHtml ? extractOverview(buildHtml) : gearData.role;
  const abilityScores = buildHtml ? extractAbilityScores(buildHtml) : null;
  const progression = buildHtml ? extractClassProgression(buildHtml) : [];

  // Create equipment from items list
  const equipment = {
    act3: gearData.items.map((item) => ({
      slot: "Equipment",
      itemName: item,
    })),
  };

  return {
    id: buildId,
    title: gearData.name,
    slug: buildId,
    summary: overview || `${gearData.role} build featuring ${gearData.items.slice(0, 3).join(", ")}.`,
    icon: gearData.icon,
    role: gearData.role,
    classId: classInfo.classId || null,
    subclassId: classInfo.subclassId || null,
    raceId: null, // Would need to parse from HTML
    backgroundId: null, // Would need to parse from HTML
    origin: null,
    abilityScores,
    levelProgression: progression,
    equipment,
    gameplayTips: overview,
    playstyle: roleToPlaystyle(gearData.role),
    difficulty: buildDifficulty[buildId] || "intermediate",
    tags: generateTags(gearData, gearData.role),
    isMulticlass: classInfo.isMulticlass,
    multiclassInfo: classInfo.multiclassInfo || null,
  };
}

async function main() {
  console.log("🎮 BG3 Build Importer");
  console.log("====================\n");

  // Read the BG3 site HTML
  console.log(`📖 Reading BG3 site from: ${BG3_SITE_PATH}`);
  const html = fs.readFileSync(BG3_SITE_PATH, "utf-8");
  console.log(`   File size: ${(html.length / 1024).toFixed(1)} KB\n`);

  // Extract buildGear object
  console.log("🔍 Extracting build data...");
  const buildGear = extractBuildGearObject(html);
  const buildIds = Object.keys(buildGear);
  console.log(`   Found ${buildIds.length} builds\n`);

  // Process each build
  const builds: ExtractedBuild[] = [];

  for (const buildId of buildIds) {
    const gearData = buildGear[buildId];
    const buildHtml = extractBuildHtmlContent(html, buildId);

    console.log(`   ✓ ${gearData.icon} ${gearData.name} (${gearData.role})`);

    const build = createBuildFromData(buildId, gearData, buildHtml);
    builds.push(build);
  }

  console.log("\n📦 Creating output files...");

  // Create output directory
  const outputDir = path.join(__dirname, "..", "src", "lib", "db", "seed");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Write builds to JSON file
  const jsonPath = path.join(outputDir, "imported-bg3-builds.json");
  fs.writeFileSync(jsonPath, JSON.stringify(builds, null, 2));
  console.log(`   ✓ Written to: ${jsonPath}`);

  // Create TypeScript export file
  const tsContent = `// Auto-generated BG3 builds imported from bg3-builds-site
// Generated on: ${new Date().toISOString()}

import type { NewBG3Build } from "../schema";

export const IMPORTED_BG3_BUILDS: Omit<NewBG3Build, "authorId">[] = ${JSON.stringify(
    builds.map((b) => ({
      id: b.id,
      title: b.title,
      slug: b.slug,
      summary: b.summary,
      classId: b.classId,
      subclassId: b.subclassId,
      raceId: b.raceId,
      backgroundId: b.backgroundId,
      origin: b.origin,
      abilityScores: b.abilityScores,
      levelProgression: b.levelProgression,
      equipment: b.equipment,
      gameplayTips: b.gameplayTips,
      playstyle: b.playstyle,
      difficulty: b.difficulty,
      tags: b.tags,
      isMulticlass: b.isMulticlass,
      multiclassInfo: b.multiclassInfo,
      isPublic: true,
      isVerified: true,
      isFeatured: false,
      patchVersion: "Patch 7",
    })),
    null,
    2
  )};

export const BUILD_ICONS: Record<string, string> = ${JSON.stringify(
    Object.fromEntries(builds.map((b) => [b.id, b.icon])),
    null,
    2
  )};

export const BUILD_ROLES: Record<string, string> = ${JSON.stringify(
    Object.fromEntries(builds.map((b) => [b.id, b.role])),
    null,
    2
  )};
`;

  const tsPath = path.join(outputDir, "imported-bg3-builds.ts");
  fs.writeFileSync(tsPath, tsContent);
  console.log(`   ✓ Written to: ${tsPath}`);

  console.log("\n✅ Import complete!");
  console.log(`   Total builds: ${builds.length}`);
  console.log("\nNext steps:");
  console.log("1. Review the generated files");
  console.log("2. Update the seed endpoint to include these builds");
  console.log("3. Run the seed endpoint to import into the database");
}

main().catch(console.error);
