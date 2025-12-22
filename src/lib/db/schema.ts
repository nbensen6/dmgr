import {
  pgTable,
  varchar,
  text,
  integer,
  boolean,
  timestamp,
  json,
  pgEnum,
  primaryKey,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ==================== ENUMS ====================

export const userRoleEnum = pgEnum("user_role", ["user", "verified_creator", "moderator", "admin"]);
export const skillTypeEnum = pgEnum("skill_type", ["skill", "support", "meta"]);
export const rarityEnum = pgEnum("rarity", ["normal", "magic", "rare", "unique"]);
export const passiveTypeEnum = pgEnum("passive_type", ["normal", "notable", "keystone", "mastery", "ascendancy"]);
export const playstyleEnum = pgEnum("playstyle", ["melee", "ranged", "caster", "summoner", "totem", "trap", "mine", "hybrid"]);
export const difficultyEnum = pgEnum("difficulty", ["beginner", "intermediate", "advanced"]);
export const guideTypeEnum = pgEnum("guide_type", ["build_guide", "mechanic_guide", "leveling_guide", "boss_guide", "general"]);
export const tierListCategoryEnum = pgEnum("tier_list_category", ["builds", "skills", "uniques", "ascendancies", "league_starters", "boss_killers", "mappers"]);
export const voteTargetTypeEnum = pgEnum("vote_target_type", ["build", "guide", "tier_list", "comment", "bg3_build"]);
export const commentTargetTypeEnum = pgEnum("comment_target_type", ["build", "guide", "tier_list", "bg3_build"]);

// BG3 Enums
export const bg3AbilityEnum = pgEnum("bg3_ability", [
  "strength", "dexterity", "constitution", "intelligence", "wisdom", "charisma"
]);
export const bg3DifficultyEnum = pgEnum("bg3_difficulty", ["beginner", "intermediate", "advanced"]);
export const bg3PlaystyleEnum = pgEnum("bg3_playstyle", ["melee", "ranged", "caster", "support", "stealth", "hybrid"]);

// ==================== USERS ====================

export const users = pgTable(
  "users",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    // NextAuth required fields
    name: varchar("name", { length: 255 }),
    email: varchar("email", { length: 255 }).unique(),
    emailVerified: timestamp("email_verified", { mode: "date" }),
    image: varchar("image", { length: 512 }),
    // Custom fields
    discordId: varchar("discord_id", { length: 32 }).unique(),
    role: userRoleEnum("role").default("user").notNull(),
    bio: text("bio"),
    createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("discord_id_idx").on(table.discordId),
    index("email_idx").on(table.email),
  ]
);

export const sessions = pgTable(
  "sessions",
  {
    sessionToken: varchar("session_token", { length: 255 }).primaryKey(),
    userId: varchar("user_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (table) => [index("session_user_id_idx").on(table.userId)]
);

export const accounts = pgTable(
  "accounts",
  {
    userId: varchar("user_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: varchar("type", { length: 255 }).notNull(),
    provider: varchar("provider", { length: 255 }).notNull(),
    providerAccountId: varchar("provider_account_id", { length: 255 }).notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: varchar("token_type", { length: 255 }),
    scope: varchar("scope", { length: 255 }),
    id_token: text("id_token"),
    session_state: varchar("session_state", { length: 255 }),
  },
  (table) => [
    primaryKey({ columns: [table.provider, table.providerAccountId] }),
    index("account_user_id_idx").on(table.userId),
  ]
);

// ==================== POE2 GAME DATA ====================

export const poe2Classes = pgTable("poe2_classes", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 64 }).notNull().unique(),
  baseClass: varchar("base_class", { length: 64 }).notNull(),
  ascendancy: varchar("ascendancy", { length: 64 }),
  description: text("description"),
  iconUrl: varchar("icon_url", { length: 512 }),
  startingAttributes: json("starting_attributes").$type<{
    strength: number;
    dexterity: number;
    intelligence: number;
  }>(),
});

export const poe2Skills = pgTable(
  "poe2_skills",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    gameId: varchar("game_id", { length: 64 }).notNull().unique(),
    name: varchar("name", { length: 128 }).notNull(),
    type: skillTypeEnum("type").notNull(),
    tags: json("tags").$type<string[]>(),
    description: text("description"),
    iconUrl: varchar("icon_url", { length: 512 }),
    levelRequirement: integer("level_requirement"),
    baseData: json("base_data").$type<Record<string, unknown>>(),
  },
  (table) => [
    index("skill_name_idx").on(table.name),
    index("skill_type_idx").on(table.type),
  ]
);

export const poe2Items = pgTable(
  "poe2_items",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    gameId: varchar("game_id", { length: 64 }).notNull().unique(),
    name: varchar("name", { length: 128 }).notNull(),
    type: varchar("type", { length: 64 }).notNull(),
    slot: varchar("slot", { length: 32 }).notNull(),
    rarity: rarityEnum("rarity").notNull(),
    description: text("description"),
    iconUrl: varchar("icon_url", { length: 512 }),
    implicitMods: json("implicit_mods").$type<string[]>(),
    explicitMods: json("explicit_mods").$type<string[]>(),
    requirements: json("requirements").$type<{
      level?: number;
      strength?: number;
      dexterity?: number;
      intelligence?: number;
    }>(),
    baseData: json("base_data").$type<Record<string, unknown>>(),
  },
  (table) => [
    index("item_name_idx").on(table.name),
    index("item_type_idx").on(table.type),
    index("item_slot_idx").on(table.slot),
  ]
);

export const poe2PassiveNodes = pgTable(
  "poe2_passive_nodes",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    gameId: varchar("game_id", { length: 64 }).notNull().unique(),
    name: varchar("name", { length: 128 }).notNull(),
    type: passiveTypeEnum("type").notNull(),
    classRestriction: varchar("class_restriction", { length: 64 }),
    x: integer("x").notNull(),
    y: integer("y").notNull(),
    iconUrl: varchar("icon_url", { length: 512 }),
    stats: json("stats").$type<string[]>(),
    connections: json("connections").$type<string[]>(),
  },
  (table) => [
    uniqueIndex("passive_game_id_idx").on(table.gameId),
    index("passive_type_idx").on(table.type),
  ]
);

// ==================== BG3 GAME DATA ====================

export const bg3Classes = pgTable("bg3_classes", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 64 }).notNull().unique(),
  description: text("description"),
  iconUrl: varchar("icon_url", { length: 512 }),
  primaryAbility: bg3AbilityEnum("primary_ability"),
  savingThrows: json("saving_throws").$type<string[]>(),
  hitDie: integer("hit_die").notNull(),
  spellcasting: boolean("spellcasting").default(false),
});

export const bg3Subclasses = pgTable(
  "bg3_subclasses",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    classId: varchar("class_id", { length: 36 })
      .notNull()
      .references(() => bg3Classes.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 64 }).notNull(),
    description: text("description"),
    iconUrl: varchar("icon_url", { length: 512 }),
    levelAvailable: integer("level_available").default(1).notNull(),
  },
  (table) => [
    index("bg3_subclass_class_idx").on(table.classId),
    uniqueIndex("bg3_subclass_unique").on(table.classId, table.name),
  ]
);

export const bg3Races = pgTable(
  "bg3_races",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    name: varchar("name", { length: 64 }).notNull(),
    parentRaceId: varchar("parent_race_id", { length: 36 }),
    description: text("description"),
    iconUrl: varchar("icon_url", { length: 512 }),
    abilityBonuses: json("ability_bonuses").$type<{
      strength?: number;
      dexterity?: number;
      constitution?: number;
      intelligence?: number;
      wisdom?: number;
      charisma?: number;
    }>(),
    racialFeatures: json("racial_features").$type<{
      name: string;
      description: string;
    }[]>(),
    speed: integer("speed").default(9),
  },
  (table) => [index("bg3_race_parent_idx").on(table.parentRaceId)]
);

export const bg3Backgrounds = pgTable("bg3_backgrounds", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 64 }).notNull().unique(),
  description: text("description"),
  skillProficiencies: json("skill_proficiencies").$type<string[]>(),
  backgroundFeature: text("background_feature"),
});

export const bg3Skills = pgTable("bg3_skills", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 64 }).notNull().unique(),
  ability: bg3AbilityEnum("ability").notNull(),
  description: text("description"),
});

export const bg3Spells = pgTable(
  "bg3_spells",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    name: varchar("name", { length: 128 }).notNull(),
    level: integer("level").notNull(),
    school: varchar("school", { length: 32 }).notNull(),
    castingTime: varchar("casting_time", { length: 32 }),
    range: varchar("range", { length: 32 }),
    components: varchar("components", { length: 16 }),
    duration: varchar("duration", { length: 64 }),
    concentration: boolean("concentration").default(false),
    ritual: boolean("ritual").default(false),
    description: text("description"),
    higherLevels: text("higher_levels"),
    iconUrl: varchar("icon_url", { length: 512 }),
    classes: json("classes").$type<string[]>(),
  },
  (table) => [
    index("bg3_spell_level_idx").on(table.level),
    index("bg3_spell_name_idx").on(table.name),
  ]
);

export const bg3Items = pgTable(
  "bg3_items",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    name: varchar("name", { length: 128 }).notNull(),
    type: varchar("type", { length: 32 }).notNull(),
    slot: varchar("slot", { length: 32 }),
    rarity: varchar("rarity", { length: 16 }).notNull(),
    description: text("description"),
    effects: json("effects").$type<string[]>(),
    requirements: json("requirements").$type<{
      level?: number;
      class?: string[];
      ability?: { [key: string]: number };
    }>(),
    location: varchar("location", { length: 256 }),
    act: integer("act"),
    iconUrl: varchar("icon_url", { length: 512 }),
  },
  (table) => [
    index("bg3_item_type_idx").on(table.type),
    index("bg3_item_slot_idx").on(table.slot),
    index("bg3_item_act_idx").on(table.act),
  ]
);

// ==================== BG3 BUILDS ====================

export const bg3Builds = pgTable(
  "bg3_builds",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    authorId: varchar("author_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    // Basic Info
    title: varchar("title", { length: 256 }).notNull(),
    slug: varchar("slug", { length: 300 }).notNull().unique(),
    summary: text("summary"),

    // Character Setup
    classId: varchar("class_id", { length: 36 }).references(() => bg3Classes.id),
    subclassId: varchar("subclass_id", { length: 36 }).references(() => bg3Subclasses.id),
    raceId: varchar("race_id", { length: 36 }).references(() => bg3Races.id),
    backgroundId: varchar("background_id", { length: 36 }).references(() => bg3Backgrounds.id),

    // For Origin/Companion builds
    origin: varchar("origin", { length: 64 }),

    // Ability Scores
    abilityScores: json("ability_scores").$type<{
      strength: number;
      dexterity: number;
      constitution: number;
      intelligence: number;
      wisdom: number;
      charisma: number;
    }>(),

    // Skills
    skillProficiencies: json("skill_proficiencies").$type<string[]>(),

    // Level Progression (1-12)
    levelProgression: json("level_progression").$type<{
      level: number;
      class?: string;
      subclass?: string;
      features?: string[];
      abilityScoreImprovement?: {
        type: "asi" | "feat";
        choices: string[];
      };
      spellsLearned?: string[];
      notes?: string;
    }[]>(),

    // Spells by Level
    spellRecommendations: json("spell_recommendations").$type<{
      cantrips?: string[];
      level1?: string[];
      level2?: string[];
      level3?: string[];
      level4?: string[];
      level5?: string[];
      level6?: string[];
    }>(),

    // Equipment
    equipment: json("equipment").$type<{
      act1?: { slot: string; itemName: string; notes?: string }[];
      act2?: { slot: string; itemName: string; notes?: string }[];
      act3?: { slot: string; itemName: string; notes?: string }[];
    }>(),

    // Guide Content
    raceExplanation: text("race_explanation"),
    abilityExplanation: text("ability_explanation"),
    gameplayTips: text("gameplay_tips"),

    // Metadata
    playstyle: bg3PlaystyleEnum("playstyle"),
    difficulty: bg3DifficultyEnum("difficulty"),
    tags: json("tags").$type<string[]>(),

    // Multiclass support
    isMulticlass: boolean("is_multiclass").default(false),
    multiclassInfo: json("multiclass_info").$type<{
      classes: { classId: string; levels: number }[];
    }>(),

    // Status
    isPublic: boolean("is_public").default(true).notNull(),
    isVerified: boolean("is_verified").default(false).notNull(),
    isFeatured: boolean("is_featured").default(false).notNull(),

    patchVersion: varchar("patch_version", { length: 16 }),
    version: integer("version").default(1).notNull(),
    viewCount: integer("view_count").default(0).notNull(),

    createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
  },
  (table) => [
    index("bg3_build_author_idx").on(table.authorId),
    index("bg3_build_class_idx").on(table.classId),
    index("bg3_build_origin_idx").on(table.origin),
    uniqueIndex("bg3_build_slug_idx").on(table.slug),
    index("bg3_build_public_idx").on(table.isPublic),
    index("bg3_build_featured_idx").on(table.isFeatured),
    index("bg3_build_created_idx").on(table.createdAt),
  ]
);

// ==================== BUILDS ====================

export const builds = pgTable(
  "builds",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    authorId: varchar("author_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 256 }).notNull(),
    slug: varchar("slug", { length: 300 }).notNull().unique(),
    description: text("description"),
    classId: varchar("class_id", { length: 36 }).references(
      () => poe2Classes.id
    ),

    skillTreeData: json("skill_tree_data").$type<{
      allocatedNodes: string[];
      masterySelections: Record<string, string>;
    }>(),

    gearData: json("gear_data").$type<{
      [slot: string]: {
        itemId?: string;
        customItem?: {
          name: string;
          mods: string[];
        };
        sockets?: Array<{
          gemId: string;
          level: number;
          quality: number;
        }>;
      };
    }>(),

    gemLinksData: json("gem_links_data").$type<{
      groups: Array<{
        mainSkillId: string;
        supportGemIds: string[];
        slot: string;
      }>;
    }>(),

    statsSnapshot: json("stats_snapshot").$type<{
      life: number;
      mana: number;
      energyShield: number;
      armour: number;
      evasion: number;
      resistances: {
        fire: number;
        cold: number;
        lightning: number;
        chaos: number;
      };
      dps?: number;
    }>(),

    buildCode: text("build_code"),

    isPublic: boolean("is_public").default(true).notNull(),
    isVerified: boolean("is_verified").default(false).notNull(),
    isFeatured: boolean("is_featured").default(false).notNull(),

    playstyle: playstyleEnum("playstyle"),
    difficulty: difficultyEnum("difficulty"),
    tags: json("tags").$type<string[]>(),

    patchVersion: varchar("patch_version", { length: 16 }),
    version: integer("version").default(1).notNull(),

    viewCount: integer("view_count").default(0).notNull(),

    createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
  },
  (table) => [
    index("build_author_id_idx").on(table.authorId),
    index("build_class_id_idx").on(table.classId),
    uniqueIndex("build_slug_idx").on(table.slug),
    index("build_public_idx").on(table.isPublic),
    index("build_featured_idx").on(table.isFeatured),
    index("build_created_at_idx").on(table.createdAt),
  ]
);

// ==================== GUIDES ====================

export const guides = pgTable(
  "guides",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    authorId: varchar("author_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    buildId: varchar("build_id", { length: 36 }).references(() => builds.id, {
      onDelete: "set null",
    }),

    title: varchar("title", { length: 256 }).notNull(),
    slug: varchar("slug", { length: 300 }).notNull().unique(),
    excerpt: text("excerpt"),
    content: text("content").notNull(),

    type: guideTypeEnum("type").default("build_guide").notNull(),
    classId: varchar("class_id", { length: 36 }).references(
      () => poe2Classes.id
    ),
    tags: json("tags").$type<string[]>(),

    isPublished: boolean("is_published").default(false).notNull(),
    isVerified: boolean("is_verified").default(false).notNull(),
    isFeatured: boolean("is_featured").default(false).notNull(),

    patchVersion: varchar("patch_version", { length: 16 }),

    viewCount: integer("view_count").default(0).notNull(),

    createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
    publishedAt: timestamp("published_at", { mode: "date" }),
  },
  (table) => [
    index("guide_author_id_idx").on(table.authorId),
    index("guide_build_id_idx").on(table.buildId),
    uniqueIndex("guide_slug_idx").on(table.slug),
    index("guide_published_idx").on(table.isPublished),
    index("guide_type_idx").on(table.type),
  ]
);

// ==================== TIER LISTS ====================

export const tierLists = pgTable(
  "tier_lists",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    authorId: varchar("author_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    title: varchar("title", { length: 256 }).notNull(),
    slug: varchar("slug", { length: 300 }).notNull().unique(),
    description: text("description"),

    category: tierListCategoryEnum("category").notNull(),

    tiers: json("tiers").$type<{
      [tierName: string]: {
        items: Array<{
          id: string;
          type: "build" | "skill" | "item" | "class";
          notes?: string;
        }>;
      };
    }>(),

    isPublished: boolean("is_published").default(false).notNull(),
    isVerified: boolean("is_verified").default(false).notNull(),
    isOfficial: boolean("is_official").default(false).notNull(),

    patchVersion: varchar("patch_version", { length: 16 }),
    viewCount: integer("view_count").default(0).notNull(),

    createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
  },
  (table) => [
    index("tier_list_author_id_idx").on(table.authorId),
    uniqueIndex("tier_list_slug_idx").on(table.slug),
    index("tier_list_category_idx").on(table.category),
  ]
);

// ==================== VOTES & RATINGS ====================

export const votes = pgTable(
  "votes",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    userId: varchar("user_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    targetType: voteTargetTypeEnum("target_type").notNull(),
    targetId: varchar("target_id", { length: 36 }).notNull(),

    value: integer("value").notNull(), // 1 for upvote, -1 for downvote

    createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("vote_user_target_idx").on(
      table.userId,
      table.targetType,
      table.targetId
    ),
    index("vote_target_idx").on(table.targetType, table.targetId),
  ]
);

export const voteCounts = pgTable(
  "vote_counts",
  {
    targetType: voteTargetTypeEnum("target_type").notNull(),
    targetId: varchar("target_id", { length: 36 }).notNull(),
    upvotes: integer("upvotes").default(0).notNull(),
    downvotes: integer("downvotes").default(0).notNull(),
    score: integer("score").default(0).notNull(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
  },
  (table) => [primaryKey({ columns: [table.targetType, table.targetId] })]
);

// ==================== COMMENTS ====================

export const comments = pgTable(
  "comments",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    authorId: varchar("author_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    targetType: commentTargetTypeEnum("target_type").notNull(),
    targetId: varchar("target_id", { length: 36 }).notNull(),

    parentId: varchar("parent_id", { length: 36 }),

    content: text("content").notNull(),
    isEdited: boolean("is_edited").default(false).notNull(),
    isDeleted: boolean("is_deleted").default(false).notNull(),

    createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
  },
  (table) => [
    index("comment_author_id_idx").on(table.authorId),
    index("comment_target_idx").on(table.targetType, table.targetId),
    index("comment_parent_id_idx").on(table.parentId),
  ]
);

// ==================== SAVED/FAVORITES ====================

export const savedBuilds = pgTable(
  "saved_builds",
  {
    userId: varchar("user_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    buildId: varchar("build_id", { length: 36 })
      .notNull()
      .references(() => builds.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  },
  (table) => [primaryKey({ columns: [table.userId, table.buildId] })]
);

// ==================== RELATIONS ====================

export const usersRelations = relations(users, ({ many }) => ({
  builds: many(builds),
  bg3Builds: many(bg3Builds),
  guides: many(guides),
  tierLists: many(tierLists),
  votes: many(votes),
  comments: many(comments),
  savedBuilds: many(savedBuilds),
  sessions: many(sessions),
  accounts: many(accounts),
}));

export const buildsRelations = relations(builds, ({ one, many }) => ({
  author: one(users, {
    fields: [builds.authorId],
    references: [users.id],
  }),
  class: one(poe2Classes, {
    fields: [builds.classId],
    references: [poe2Classes.id],
  }),
  guides: many(guides),
  savedBy: many(savedBuilds),
}));

export const guidesRelations = relations(guides, ({ one }) => ({
  author: one(users, {
    fields: [guides.authorId],
    references: [users.id],
  }),
  build: one(builds, {
    fields: [guides.buildId],
    references: [builds.id],
  }),
  class: one(poe2Classes, {
    fields: [guides.classId],
    references: [poe2Classes.id],
  }),
}));

export const tierListsRelations = relations(tierLists, ({ one }) => ({
  author: one(users, {
    fields: [tierLists.authorId],
    references: [users.id],
  }),
}));

export const commentsRelations = relations(comments, ({ one, many }) => ({
  author: one(users, {
    fields: [comments.authorId],
    references: [users.id],
  }),
  parent: one(comments, {
    fields: [comments.parentId],
    references: [comments.id],
    relationName: "replies",
  }),
  replies: many(comments, { relationName: "replies" }),
}));

export const savedBuildsRelations = relations(savedBuilds, ({ one }) => ({
  user: one(users, {
    fields: [savedBuilds.userId],
    references: [users.id],
  }),
  build: one(builds, {
    fields: [savedBuilds.buildId],
    references: [builds.id],
  }),
}));

// ==================== BG3 RELATIONS ====================

export const bg3ClassesRelations = relations(bg3Classes, ({ many }) => ({
  subclasses: many(bg3Subclasses),
  builds: many(bg3Builds),
}));

export const bg3SubclassesRelations = relations(bg3Subclasses, ({ one }) => ({
  class: one(bg3Classes, {
    fields: [bg3Subclasses.classId],
    references: [bg3Classes.id],
  }),
}));

export const bg3RacesRelations = relations(bg3Races, ({ one }) => ({
  parentRace: one(bg3Races, {
    fields: [bg3Races.parentRaceId],
    references: [bg3Races.id],
  }),
}));

export const bg3BuildsRelations = relations(bg3Builds, ({ one }) => ({
  author: one(users, {
    fields: [bg3Builds.authorId],
    references: [users.id],
  }),
  class: one(bg3Classes, {
    fields: [bg3Builds.classId],
    references: [bg3Classes.id],
  }),
  subclass: one(bg3Subclasses, {
    fields: [bg3Builds.subclassId],
    references: [bg3Subclasses.id],
  }),
  race: one(bg3Races, {
    fields: [bg3Builds.raceId],
    references: [bg3Races.id],
  }),
  background: one(bg3Backgrounds, {
    fields: [bg3Builds.backgroundId],
    references: [bg3Backgrounds.id],
  }),
}));

// ==================== BG3 FEATS ====================

export const bg3Feats = pgTable("bg3_feats", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 64 }).notNull().unique(),
  description: text("description"),
  prerequisites: json("prerequisites").$type<{
    ability?: { [key: string]: number };
    proficiency?: string[];
  }>(),
  benefits: json("benefits").$type<string[]>(),
});

// ==================== BG3 PLANNER BUILDS ====================

export const bg3PlannerBuilds = pgTable("bg3_planner_builds", {
  id: varchar("id", { length: 36 }).primaryKey(), // nanoid for URL
  userId: varchar("user_id", { length: 36 }).references(() => users.id),
  name: varchar("name", { length: 128 }).default("Untitled Build"),
  raceId: varchar("race_id", { length: 36 }),
  backgroundId: varchar("background_id", { length: 36 }),
  origin: varchar("origin", { length: 64 }),
  abilityScores: json("ability_scores").$type<{
    str: number;
    dex: number;
    con: number;
    int: number;
    wis: number;
    cha: number;
  }>(),
  skillProficiencies: json("skill_proficiencies").$type<string[]>(),
  levelProgression: json("level_progression").$type<{
    level: number;
    classId: string;
    subclassId?: string;
    featId?: string;
    asiChoices?: { ability: string; points: number }[];
    spellsLearned?: string[];
    notes?: string;
  }[]>(),
  equipment: json("equipment").$type<{
    act1: { [slot: string]: string };
    act2: { [slot: string]: string };
    act3: { [slot: string]: string };
  }>(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  expiresAt: timestamp("expires_at"), // 30 days for guest builds
});

// ==================== TYPE EXPORTS ====================

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type Build = typeof builds.$inferSelect;
export type NewBuild = typeof builds.$inferInsert;

export type Guide = typeof guides.$inferSelect;
export type NewGuide = typeof guides.$inferInsert;

export type TierList = typeof tierLists.$inferSelect;
export type NewTierList = typeof tierLists.$inferInsert;

export type Vote = typeof votes.$inferSelect;
export type Comment = typeof comments.$inferSelect;

export type BG3Class = typeof bg3Classes.$inferSelect;
export type BG3Subclass = typeof bg3Subclasses.$inferSelect;
export type BG3Race = typeof bg3Races.$inferSelect;
export type BG3Background = typeof bg3Backgrounds.$inferSelect;
export type BG3Skill = typeof bg3Skills.$inferSelect;
export type BG3Spell = typeof bg3Spells.$inferSelect;
export type BG3Item = typeof bg3Items.$inferSelect;
export type BG3Build = typeof bg3Builds.$inferSelect;
export type NewBG3Build = typeof bg3Builds.$inferInsert;
export type BG3Feat = typeof bg3Feats.$inferSelect;
export type BG3PlannerBuild = typeof bg3PlannerBuilds.$inferSelect;
export type NewBG3PlannerBuild = typeof bg3PlannerBuilds.$inferInsert;
