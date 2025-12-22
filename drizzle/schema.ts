import { pgTable, index, varchar, text, json, integer, unique, boolean, uniqueIndex, foreignKey, timestamp, primaryKey, pgEnum } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const bg3Ability = pgEnum("bg3_ability", ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'])
export const bg3Difficulty = pgEnum("bg3_difficulty", ['beginner', 'intermediate', 'advanced'])
export const bg3Playstyle = pgEnum("bg3_playstyle", ['melee', 'ranged', 'caster', 'support', 'stealth', 'hybrid'])
export const commentTargetType = pgEnum("comment_target_type", ['build', 'guide', 'tier_list', 'bg3_build'])
export const difficulty = pgEnum("difficulty", ['beginner', 'intermediate', 'advanced'])
export const guideType = pgEnum("guide_type", ['build_guide', 'mechanic_guide', 'leveling_guide', 'boss_guide', 'general'])
export const passiveType = pgEnum("passive_type", ['normal', 'notable', 'keystone', 'mastery', 'ascendancy'])
export const playstyle = pgEnum("playstyle", ['melee', 'ranged', 'caster', 'summoner', 'totem', 'trap', 'mine', 'hybrid'])
export const rarity = pgEnum("rarity", ['normal', 'magic', 'rare', 'unique'])
export const skillType = pgEnum("skill_type", ['skill', 'support', 'meta'])
export const tierListCategory = pgEnum("tier_list_category", ['builds', 'skills', 'uniques', 'ascendancies', 'league_starters', 'boss_killers', 'mappers'])
export const userRole = pgEnum("user_role", ['user', 'verified_creator', 'moderator', 'admin'])
export const voteTargetType = pgEnum("vote_target_type", ['build', 'guide', 'tier_list', 'comment', 'bg3_build'])


export const bg3Items = pgTable("bg3_items", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	name: varchar({ length: 128 }).notNull(),
	type: varchar({ length: 32 }).notNull(),
	slot: varchar({ length: 32 }),
	rarity: varchar({ length: 16 }).notNull(),
	description: text(),
	effects: json(),
	requirements: json(),
	location: varchar({ length: 256 }),
	act: integer(),
	iconUrl: varchar("icon_url", { length: 512 }),
}, (table) => [
	index("bg3_item_act_idx").using("btree", table.act.asc().nullsLast().op("int4_ops")),
	index("bg3_item_slot_idx").using("btree", table.slot.asc().nullsLast().op("text_ops")),
	index("bg3_item_type_idx").using("btree", table.type.asc().nullsLast().op("text_ops")),
]);

export const bg3Skills = pgTable("bg3_skills", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	name: varchar({ length: 64 }).notNull(),
	ability: bg3Ability().notNull(),
	description: text(),
}, (table) => [
	unique("bg3_skills_name_unique").on(table.name),
]);

export const bg3Spells = pgTable("bg3_spells", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	name: varchar({ length: 128 }).notNull(),
	level: integer().notNull(),
	school: varchar({ length: 32 }).notNull(),
	castingTime: varchar("casting_time", { length: 32 }),
	range: varchar({ length: 32 }),
	components: varchar({ length: 16 }),
	duration: varchar({ length: 64 }),
	concentration: boolean().default(false),
	ritual: boolean().default(false),
	description: text(),
	higherLevels: text("higher_levels"),
	iconUrl: varchar("icon_url", { length: 512 }),
	classes: json(),
}, (table) => [
	index("bg3_spell_level_idx").using("btree", table.level.asc().nullsLast().op("int4_ops")),
	index("bg3_spell_name_idx").using("btree", table.name.asc().nullsLast().op("text_ops")),
]);

export const bg3Subclasses = pgTable("bg3_subclasses", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	classId: varchar("class_id", { length: 36 }).notNull(),
	name: varchar({ length: 64 }).notNull(),
	description: text(),
	iconUrl: varchar("icon_url", { length: 512 }),
	levelAvailable: integer("level_available").default(1).notNull(),
}, (table) => [
	index("bg3_subclass_class_idx").using("btree", table.classId.asc().nullsLast().op("text_ops")),
	uniqueIndex("bg3_subclass_unique").using("btree", table.classId.asc().nullsLast().op("text_ops"), table.name.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.classId],
			foreignColumns: [bg3Classes.id],
			name: "bg3_subclasses_class_id_bg3_classes_id_fk"
		}).onDelete("cascade"),
]);

export const bg3Races = pgTable("bg3_races", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	name: varchar({ length: 64 }).notNull(),
	parentRaceId: varchar("parent_race_id", { length: 36 }),
	description: text(),
	iconUrl: varchar("icon_url", { length: 512 }),
	abilityBonuses: json("ability_bonuses"),
	racialFeatures: json("racial_features"),
	speed: integer().default(9),
}, (table) => [
	index("bg3_race_parent_idx").using("btree", table.parentRaceId.asc().nullsLast().op("text_ops")),
]);

export const builds = pgTable("builds", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	authorId: varchar("author_id", { length: 36 }).notNull(),
	title: varchar({ length: 256 }).notNull(),
	slug: varchar({ length: 300 }).notNull(),
	description: text(),
	classId: varchar("class_id", { length: 36 }),
	skillTreeData: json("skill_tree_data"),
	gearData: json("gear_data"),
	gemLinksData: json("gem_links_data"),
	statsSnapshot: json("stats_snapshot"),
	buildCode: text("build_code"),
	isPublic: boolean("is_public").default(true).notNull(),
	isVerified: boolean("is_verified").default(false).notNull(),
	isFeatured: boolean("is_featured").default(false).notNull(),
	playstyle: playstyle(),
	difficulty: difficulty(),
	tags: json(),
	patchVersion: varchar("patch_version", { length: 16 }),
	version: integer().default(1).notNull(),
	viewCount: integer("view_count").default(0).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("build_author_id_idx").using("btree", table.authorId.asc().nullsLast().op("text_ops")),
	index("build_class_id_idx").using("btree", table.classId.asc().nullsLast().op("text_ops")),
	index("build_created_at_idx").using("btree", table.createdAt.asc().nullsLast().op("timestamp_ops")),
	index("build_featured_idx").using("btree", table.isFeatured.asc().nullsLast().op("bool_ops")),
	index("build_public_idx").using("btree", table.isPublic.asc().nullsLast().op("bool_ops")),
	uniqueIndex("build_slug_idx").using("btree", table.slug.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.authorId],
			foreignColumns: [users.id],
			name: "builds_author_id_users_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.classId],
			foreignColumns: [poe2Classes.id],
			name: "builds_class_id_poe2_classes_id_fk"
		}),
	unique("builds_slug_unique").on(table.slug),
]);

export const comments = pgTable("comments", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	authorId: varchar("author_id", { length: 36 }).notNull(),
	targetType: commentTargetType("target_type").notNull(),
	targetId: varchar("target_id", { length: 36 }).notNull(),
	parentId: varchar("parent_id", { length: 36 }),
	content: text().notNull(),
	isEdited: boolean("is_edited").default(false).notNull(),
	isDeleted: boolean("is_deleted").default(false).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("comment_author_id_idx").using("btree", table.authorId.asc().nullsLast().op("text_ops")),
	index("comment_parent_id_idx").using("btree", table.parentId.asc().nullsLast().op("text_ops")),
	index("comment_target_idx").using("btree", table.targetType.asc().nullsLast().op("enum_ops"), table.targetId.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.authorId],
			foreignColumns: [users.id],
			name: "comments_author_id_users_id_fk"
		}).onDelete("cascade"),
]);

export const guides = pgTable("guides", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	authorId: varchar("author_id", { length: 36 }).notNull(),
	buildId: varchar("build_id", { length: 36 }),
	title: varchar({ length: 256 }).notNull(),
	slug: varchar({ length: 300 }).notNull(),
	excerpt: text(),
	content: text().notNull(),
	type: guideType().default('build_guide').notNull(),
	classId: varchar("class_id", { length: 36 }),
	tags: json(),
	isPublished: boolean("is_published").default(false).notNull(),
	isVerified: boolean("is_verified").default(false).notNull(),
	isFeatured: boolean("is_featured").default(false).notNull(),
	patchVersion: varchar("patch_version", { length: 16 }),
	viewCount: integer("view_count").default(0).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
	publishedAt: timestamp("published_at", { mode: 'string' }),
}, (table) => [
	index("guide_author_id_idx").using("btree", table.authorId.asc().nullsLast().op("text_ops")),
	index("guide_build_id_idx").using("btree", table.buildId.asc().nullsLast().op("text_ops")),
	index("guide_published_idx").using("btree", table.isPublished.asc().nullsLast().op("bool_ops")),
	uniqueIndex("guide_slug_idx").using("btree", table.slug.asc().nullsLast().op("text_ops")),
	index("guide_type_idx").using("btree", table.type.asc().nullsLast().op("enum_ops")),
	foreignKey({
			columns: [table.authorId],
			foreignColumns: [users.id],
			name: "guides_author_id_users_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.buildId],
			foreignColumns: [builds.id],
			name: "guides_build_id_builds_id_fk"
		}).onDelete("set null"),
	foreignKey({
			columns: [table.classId],
			foreignColumns: [poe2Classes.id],
			name: "guides_class_id_poe2_classes_id_fk"
		}),
	unique("guides_slug_unique").on(table.slug),
]);

export const poe2Classes = pgTable("poe2_classes", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	name: varchar({ length: 64 }).notNull(),
	baseClass: varchar("base_class", { length: 64 }).notNull(),
	ascendancy: varchar({ length: 64 }),
	description: text(),
	iconUrl: varchar("icon_url", { length: 512 }),
	startingAttributes: json("starting_attributes"),
}, (table) => [
	unique("poe2_classes_name_unique").on(table.name),
]);

export const poe2Items = pgTable("poe2_items", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	gameId: varchar("game_id", { length: 64 }).notNull(),
	name: varchar({ length: 128 }).notNull(),
	type: varchar({ length: 64 }).notNull(),
	slot: varchar({ length: 32 }).notNull(),
	rarity: rarity().notNull(),
	description: text(),
	iconUrl: varchar("icon_url", { length: 512 }),
	implicitMods: json("implicit_mods"),
	explicitMods: json("explicit_mods"),
	requirements: json(),
	baseData: json("base_data"),
}, (table) => [
	index("item_name_idx").using("btree", table.name.asc().nullsLast().op("text_ops")),
	index("item_slot_idx").using("btree", table.slot.asc().nullsLast().op("text_ops")),
	index("item_type_idx").using("btree", table.type.asc().nullsLast().op("text_ops")),
	unique("poe2_items_game_id_unique").on(table.gameId),
]);

export const poe2PassiveNodes = pgTable("poe2_passive_nodes", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	gameId: varchar("game_id", { length: 64 }).notNull(),
	name: varchar({ length: 128 }).notNull(),
	type: passiveType().notNull(),
	classRestriction: varchar("class_restriction", { length: 64 }),
	x: integer().notNull(),
	y: integer().notNull(),
	iconUrl: varchar("icon_url", { length: 512 }),
	stats: json(),
	connections: json(),
}, (table) => [
	uniqueIndex("passive_game_id_idx").using("btree", table.gameId.asc().nullsLast().op("text_ops")),
	index("passive_type_idx").using("btree", table.type.asc().nullsLast().op("enum_ops")),
	unique("poe2_passive_nodes_game_id_unique").on(table.gameId),
]);

export const poe2Skills = pgTable("poe2_skills", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	gameId: varchar("game_id", { length: 64 }).notNull(),
	name: varchar({ length: 128 }).notNull(),
	type: skillType().notNull(),
	tags: json(),
	description: text(),
	iconUrl: varchar("icon_url", { length: 512 }),
	levelRequirement: integer("level_requirement"),
	baseData: json("base_data"),
}, (table) => [
	index("skill_name_idx").using("btree", table.name.asc().nullsLast().op("text_ops")),
	index("skill_type_idx").using("btree", table.type.asc().nullsLast().op("enum_ops")),
	unique("poe2_skills_game_id_unique").on(table.gameId),
]);

export const votes = pgTable("votes", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	userId: varchar("user_id", { length: 36 }).notNull(),
	targetType: voteTargetType("target_type").notNull(),
	targetId: varchar("target_id", { length: 36 }).notNull(),
	value: integer().notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("vote_target_idx").using("btree", table.targetType.asc().nullsLast().op("enum_ops"), table.targetId.asc().nullsLast().op("enum_ops")),
	uniqueIndex("vote_user_target_idx").using("btree", table.userId.asc().nullsLast().op("enum_ops"), table.targetType.asc().nullsLast().op("text_ops"), table.targetId.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "votes_user_id_users_id_fk"
		}).onDelete("cascade"),
]);

export const sessions = pgTable("sessions", {
	sessionToken: varchar("session_token", { length: 255 }).primaryKey().notNull(),
	userId: varchar("user_id", { length: 36 }).notNull(),
	expires: timestamp({ mode: 'string' }).notNull(),
}, (table) => [
	index("session_user_id_idx").using("btree", table.userId.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "sessions_user_id_users_id_fk"
		}).onDelete("cascade"),
]);

export const tierLists = pgTable("tier_lists", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	authorId: varchar("author_id", { length: 36 }).notNull(),
	title: varchar({ length: 256 }).notNull(),
	slug: varchar({ length: 300 }).notNull(),
	description: text(),
	category: tierListCategory().notNull(),
	tiers: json(),
	isPublished: boolean("is_published").default(false).notNull(),
	isVerified: boolean("is_verified").default(false).notNull(),
	isOfficial: boolean("is_official").default(false).notNull(),
	patchVersion: varchar("patch_version", { length: 16 }),
	viewCount: integer("view_count").default(0).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("tier_list_author_id_idx").using("btree", table.authorId.asc().nullsLast().op("text_ops")),
	index("tier_list_category_idx").using("btree", table.category.asc().nullsLast().op("enum_ops")),
	uniqueIndex("tier_list_slug_idx").using("btree", table.slug.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.authorId],
			foreignColumns: [users.id],
			name: "tier_lists_author_id_users_id_fk"
		}).onDelete("cascade"),
	unique("tier_lists_slug_unique").on(table.slug),
]);

export const users = pgTable("users", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	name: varchar({ length: 255 }),
	email: varchar({ length: 255 }),
	emailVerified: timestamp("email_verified", { mode: 'string' }),
	image: varchar({ length: 512 }),
	discordId: varchar("discord_id", { length: 32 }),
	role: userRole().default('user').notNull(),
	bio: text(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	uniqueIndex("discord_id_idx").using("btree", table.discordId.asc().nullsLast().op("text_ops")),
	index("email_idx").using("btree", table.email.asc().nullsLast().op("text_ops")),
	unique("users_discord_id_unique").on(table.discordId),
	unique("users_email_unique").on(table.email),
]);

export const bg3Classes = pgTable("bg3_classes", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	name: varchar({ length: 64 }).notNull(),
	description: text(),
	iconUrl: varchar("icon_url", { length: 512 }),
	primaryAbility: bg3Ability("primary_ability"),
	savingThrows: json("saving_throws"),
	hitDie: integer("hit_die").notNull(),
	spellcasting: boolean().default(false),
}, (table) => [
	unique("bg3_classes_name_unique").on(table.name),
]);

export const bg3Backgrounds = pgTable("bg3_backgrounds", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	name: varchar({ length: 64 }).notNull(),
	description: text(),
	skillProficiencies: json("skill_proficiencies"),
	backgroundFeature: text("background_feature"),
}, (table) => [
	unique("bg3_backgrounds_name_unique").on(table.name),
]);

export const bg3Builds = pgTable("bg3_builds", {
	id: varchar({ length: 36 }).primaryKey().notNull(),
	authorId: varchar("author_id", { length: 36 }).notNull(),
	title: varchar({ length: 256 }).notNull(),
	slug: varchar({ length: 300 }).notNull(),
	summary: text(),
	classId: varchar("class_id", { length: 36 }),
	subclassId: varchar("subclass_id", { length: 36 }),
	raceId: varchar("race_id", { length: 36 }),
	backgroundId: varchar("background_id", { length: 36 }),
	origin: varchar({ length: 64 }),
	abilityScores: json("ability_scores"),
	skillProficiencies: json("skill_proficiencies"),
	levelProgression: json("level_progression"),
	spellRecommendations: json("spell_recommendations"),
	equipment: json(),
	raceExplanation: text("race_explanation"),
	abilityExplanation: text("ability_explanation"),
	gameplayTips: text("gameplay_tips"),
	playstyle: bg3Playstyle(),
	difficulty: bg3Difficulty(),
	tags: json(),
	isMulticlass: boolean("is_multiclass").default(false),
	multiclassInfo: json("multiclass_info"),
	isPublic: boolean("is_public").default(true).notNull(),
	isVerified: boolean("is_verified").default(false).notNull(),
	isFeatured: boolean("is_featured").default(false).notNull(),
	patchVersion: varchar("patch_version", { length: 16 }),
	version: integer().default(1).notNull(),
	viewCount: integer("view_count").default(0).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("bg3_build_author_idx").using("btree", table.authorId.asc().nullsLast().op("text_ops")),
	index("bg3_build_class_idx").using("btree", table.classId.asc().nullsLast().op("text_ops")),
	index("bg3_build_created_idx").using("btree", table.createdAt.asc().nullsLast().op("timestamp_ops")),
	index("bg3_build_featured_idx").using("btree", table.isFeatured.asc().nullsLast().op("bool_ops")),
	index("bg3_build_origin_idx").using("btree", table.origin.asc().nullsLast().op("text_ops")),
	index("bg3_build_public_idx").using("btree", table.isPublic.asc().nullsLast().op("bool_ops")),
	uniqueIndex("bg3_build_slug_idx").using("btree", table.slug.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.authorId],
			foreignColumns: [users.id],
			name: "bg3_builds_author_id_users_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.backgroundId],
			foreignColumns: [bg3Backgrounds.id],
			name: "bg3_builds_background_id_bg3_backgrounds_id_fk"
		}),
	foreignKey({
			columns: [table.classId],
			foreignColumns: [bg3Classes.id],
			name: "bg3_builds_class_id_bg3_classes_id_fk"
		}),
	foreignKey({
			columns: [table.raceId],
			foreignColumns: [bg3Races.id],
			name: "bg3_builds_race_id_bg3_races_id_fk"
		}),
	foreignKey({
			columns: [table.subclassId],
			foreignColumns: [bg3Subclasses.id],
			name: "bg3_builds_subclass_id_bg3_subclasses_id_fk"
		}),
	unique("bg3_builds_slug_unique").on(table.slug),
]);

export const savedBuilds = pgTable("saved_builds", {
	userId: varchar("user_id", { length: 36 }).notNull(),
	buildId: varchar("build_id", { length: 36 }).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.buildId],
			foreignColumns: [builds.id],
			name: "saved_builds_build_id_builds_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "saved_builds_user_id_users_id_fk"
		}).onDelete("cascade"),
	primaryKey({ columns: [table.buildId, table.userId], name: "saved_builds_user_id_build_id_pk"}),
]);

export const voteCounts = pgTable("vote_counts", {
	targetType: voteTargetType("target_type").notNull(),
	targetId: varchar("target_id", { length: 36 }).notNull(),
	upvotes: integer().default(0).notNull(),
	downvotes: integer().default(0).notNull(),
	score: integer().default(0).notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	primaryKey({ columns: [table.targetId, table.targetType], name: "vote_counts_target_type_target_id_pk"}),
]);

export const accounts = pgTable("accounts", {
	userId: varchar("user_id", { length: 36 }).notNull(),
	type: varchar({ length: 255 }).notNull(),
	provider: varchar({ length: 255 }).notNull(),
	providerAccountId: varchar("provider_account_id", { length: 255 }).notNull(),
	refreshToken: text("refresh_token"),
	accessToken: text("access_token"),
	expiresAt: integer("expires_at"),
	tokenType: varchar("token_type", { length: 255 }),
	scope: varchar({ length: 255 }),
	idToken: text("id_token"),
	sessionState: varchar("session_state", { length: 255 }),
}, (table) => [
	index("account_user_id_idx").using("btree", table.userId.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "accounts_user_id_users_id_fk"
		}).onDelete("cascade"),
	primaryKey({ columns: [table.provider, table.providerAccountId], name: "accounts_provider_provider_account_id_pk"}),
]);
