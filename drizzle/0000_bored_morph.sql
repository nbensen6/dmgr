CREATE TYPE "public"."bg3_ability" AS ENUM('strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma');--> statement-breakpoint
CREATE TYPE "public"."bg3_difficulty" AS ENUM('beginner', 'intermediate', 'advanced');--> statement-breakpoint
CREATE TYPE "public"."bg3_playstyle" AS ENUM('melee', 'ranged', 'caster', 'support', 'stealth', 'hybrid');--> statement-breakpoint
CREATE TYPE "public"."comment_target_type" AS ENUM('build', 'guide', 'tier_list', 'bg3_build');--> statement-breakpoint
CREATE TYPE "public"."difficulty" AS ENUM('beginner', 'intermediate', 'advanced');--> statement-breakpoint
CREATE TYPE "public"."guide_type" AS ENUM('build_guide', 'mechanic_guide', 'leveling_guide', 'boss_guide', 'general');--> statement-breakpoint
CREATE TYPE "public"."passive_type" AS ENUM('normal', 'notable', 'keystone', 'mastery', 'ascendancy');--> statement-breakpoint
CREATE TYPE "public"."playstyle" AS ENUM('melee', 'ranged', 'caster', 'summoner', 'totem', 'trap', 'mine', 'hybrid');--> statement-breakpoint
CREATE TYPE "public"."rarity" AS ENUM('normal', 'magic', 'rare', 'unique');--> statement-breakpoint
CREATE TYPE "public"."skill_type" AS ENUM('skill', 'support', 'meta');--> statement-breakpoint
CREATE TYPE "public"."tier_list_category" AS ENUM('builds', 'skills', 'uniques', 'ascendancies', 'league_starters', 'boss_killers', 'mappers');--> statement-breakpoint
CREATE TYPE "public"."user_role" AS ENUM('user', 'verified_creator', 'moderator', 'admin');--> statement-breakpoint
CREATE TYPE "public"."vote_target_type" AS ENUM('build', 'guide', 'tier_list', 'comment', 'bg3_build');--> statement-breakpoint
CREATE TABLE "accounts" (
	"user_id" varchar(36) NOT NULL,
	"type" varchar(255) NOT NULL,
	"provider" varchar(255) NOT NULL,
	"provider_account_id" varchar(255) NOT NULL,
	"refresh_token" text,
	"access_token" text,
	"expires_at" integer,
	"token_type" varchar(255),
	"scope" varchar(255),
	"id_token" text,
	"session_state" varchar(255),
	CONSTRAINT "accounts_provider_provider_account_id_pk" PRIMARY KEY("provider","provider_account_id")
);
--> statement-breakpoint
CREATE TABLE "bg3_backgrounds" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"name" varchar(64) NOT NULL,
	"description" text,
	"skill_proficiencies" json,
	"background_feature" text,
	CONSTRAINT "bg3_backgrounds_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "bg3_builds" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"author_id" varchar(36) NOT NULL,
	"title" varchar(256) NOT NULL,
	"slug" varchar(300) NOT NULL,
	"summary" text,
	"class_id" varchar(36),
	"subclass_id" varchar(36),
	"race_id" varchar(36),
	"background_id" varchar(36),
	"origin" varchar(64),
	"ability_scores" json,
	"skill_proficiencies" json,
	"level_progression" json,
	"spell_recommendations" json,
	"equipment" json,
	"race_explanation" text,
	"ability_explanation" text,
	"gameplay_tips" text,
	"playstyle" "bg3_playstyle",
	"difficulty" "bg3_difficulty",
	"tags" json,
	"is_multiclass" boolean DEFAULT false,
	"multiclass_info" json,
	"is_public" boolean DEFAULT true NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"is_featured" boolean DEFAULT false NOT NULL,
	"patch_version" varchar(16),
	"version" integer DEFAULT 1 NOT NULL,
	"view_count" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "bg3_builds_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "bg3_classes" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"name" varchar(64) NOT NULL,
	"description" text,
	"icon_url" varchar(512),
	"primary_ability" "bg3_ability",
	"saving_throws" json,
	"hit_die" integer NOT NULL,
	"spellcasting" boolean DEFAULT false,
	CONSTRAINT "bg3_classes_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "bg3_items" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"name" varchar(128) NOT NULL,
	"type" varchar(32) NOT NULL,
	"slot" varchar(32),
	"rarity" varchar(16) NOT NULL,
	"description" text,
	"effects" json,
	"requirements" json,
	"location" varchar(256),
	"act" integer,
	"icon_url" varchar(512)
);
--> statement-breakpoint
CREATE TABLE "bg3_races" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"name" varchar(64) NOT NULL,
	"parent_race_id" varchar(36),
	"description" text,
	"icon_url" varchar(512),
	"ability_bonuses" json,
	"racial_features" json,
	"speed" integer DEFAULT 9
);
--> statement-breakpoint
CREATE TABLE "bg3_skills" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"name" varchar(64) NOT NULL,
	"ability" "bg3_ability" NOT NULL,
	"description" text,
	CONSTRAINT "bg3_skills_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "bg3_spells" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"name" varchar(128) NOT NULL,
	"level" integer NOT NULL,
	"school" varchar(32) NOT NULL,
	"casting_time" varchar(32),
	"range" varchar(32),
	"components" varchar(16),
	"duration" varchar(64),
	"concentration" boolean DEFAULT false,
	"ritual" boolean DEFAULT false,
	"description" text,
	"higher_levels" text,
	"icon_url" varchar(512),
	"classes" json
);
--> statement-breakpoint
CREATE TABLE "bg3_subclasses" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"class_id" varchar(36) NOT NULL,
	"name" varchar(64) NOT NULL,
	"description" text,
	"icon_url" varchar(512),
	"level_available" integer DEFAULT 1 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "builds" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"author_id" varchar(36) NOT NULL,
	"title" varchar(256) NOT NULL,
	"slug" varchar(300) NOT NULL,
	"description" text,
	"class_id" varchar(36),
	"skill_tree_data" json,
	"gear_data" json,
	"gem_links_data" json,
	"stats_snapshot" json,
	"build_code" text,
	"is_public" boolean DEFAULT true NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"is_featured" boolean DEFAULT false NOT NULL,
	"playstyle" "playstyle",
	"difficulty" "difficulty",
	"tags" json,
	"patch_version" varchar(16),
	"version" integer DEFAULT 1 NOT NULL,
	"view_count" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "builds_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "comments" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"author_id" varchar(36) NOT NULL,
	"target_type" "comment_target_type" NOT NULL,
	"target_id" varchar(36) NOT NULL,
	"parent_id" varchar(36),
	"content" text NOT NULL,
	"is_edited" boolean DEFAULT false NOT NULL,
	"is_deleted" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "guides" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"author_id" varchar(36) NOT NULL,
	"build_id" varchar(36),
	"title" varchar(256) NOT NULL,
	"slug" varchar(300) NOT NULL,
	"excerpt" text,
	"content" text NOT NULL,
	"type" "guide_type" DEFAULT 'build_guide' NOT NULL,
	"class_id" varchar(36),
	"tags" json,
	"is_published" boolean DEFAULT false NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"is_featured" boolean DEFAULT false NOT NULL,
	"patch_version" varchar(16),
	"view_count" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"published_at" timestamp,
	CONSTRAINT "guides_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "poe2_classes" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"name" varchar(64) NOT NULL,
	"base_class" varchar(64) NOT NULL,
	"ascendancy" varchar(64),
	"description" text,
	"icon_url" varchar(512),
	"starting_attributes" json,
	CONSTRAINT "poe2_classes_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "poe2_items" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"game_id" varchar(64) NOT NULL,
	"name" varchar(128) NOT NULL,
	"type" varchar(64) NOT NULL,
	"slot" varchar(32) NOT NULL,
	"rarity" "rarity" NOT NULL,
	"description" text,
	"icon_url" varchar(512),
	"implicit_mods" json,
	"explicit_mods" json,
	"requirements" json,
	"base_data" json,
	CONSTRAINT "poe2_items_game_id_unique" UNIQUE("game_id")
);
--> statement-breakpoint
CREATE TABLE "poe2_passive_nodes" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"game_id" varchar(64) NOT NULL,
	"name" varchar(128) NOT NULL,
	"type" "passive_type" NOT NULL,
	"class_restriction" varchar(64),
	"x" integer NOT NULL,
	"y" integer NOT NULL,
	"icon_url" varchar(512),
	"stats" json,
	"connections" json,
	CONSTRAINT "poe2_passive_nodes_game_id_unique" UNIQUE("game_id")
);
--> statement-breakpoint
CREATE TABLE "poe2_skills" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"game_id" varchar(64) NOT NULL,
	"name" varchar(128) NOT NULL,
	"type" "skill_type" NOT NULL,
	"tags" json,
	"description" text,
	"icon_url" varchar(512),
	"level_requirement" integer,
	"base_data" json,
	CONSTRAINT "poe2_skills_game_id_unique" UNIQUE("game_id")
);
--> statement-breakpoint
CREATE TABLE "saved_builds" (
	"user_id" varchar(36) NOT NULL,
	"build_id" varchar(36) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "saved_builds_user_id_build_id_pk" PRIMARY KEY("user_id","build_id")
);
--> statement-breakpoint
CREATE TABLE "sessions" (
	"session_token" varchar(255) PRIMARY KEY NOT NULL,
	"user_id" varchar(36) NOT NULL,
	"expires" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tier_lists" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"author_id" varchar(36) NOT NULL,
	"title" varchar(256) NOT NULL,
	"slug" varchar(300) NOT NULL,
	"description" text,
	"category" "tier_list_category" NOT NULL,
	"tiers" json,
	"is_published" boolean DEFAULT false NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"is_official" boolean DEFAULT false NOT NULL,
	"patch_version" varchar(16),
	"view_count" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "tier_lists_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"name" varchar(255),
	"email" varchar(255),
	"email_verified" timestamp,
	"image" varchar(512),
	"discord_id" varchar(32),
	"role" "user_role" DEFAULT 'user' NOT NULL,
	"bio" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email"),
	CONSTRAINT "users_discord_id_unique" UNIQUE("discord_id")
);
--> statement-breakpoint
CREATE TABLE "vote_counts" (
	"target_type" "vote_target_type" NOT NULL,
	"target_id" varchar(36) NOT NULL,
	"upvotes" integer DEFAULT 0 NOT NULL,
	"downvotes" integer DEFAULT 0 NOT NULL,
	"score" integer DEFAULT 0 NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "vote_counts_target_type_target_id_pk" PRIMARY KEY("target_type","target_id")
);
--> statement-breakpoint
CREATE TABLE "votes" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"user_id" varchar(36) NOT NULL,
	"target_type" "vote_target_type" NOT NULL,
	"target_id" varchar(36) NOT NULL,
	"value" integer NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "accounts" ADD CONSTRAINT "accounts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bg3_builds" ADD CONSTRAINT "bg3_builds_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bg3_builds" ADD CONSTRAINT "bg3_builds_class_id_bg3_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."bg3_classes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bg3_builds" ADD CONSTRAINT "bg3_builds_subclass_id_bg3_subclasses_id_fk" FOREIGN KEY ("subclass_id") REFERENCES "public"."bg3_subclasses"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bg3_builds" ADD CONSTRAINT "bg3_builds_race_id_bg3_races_id_fk" FOREIGN KEY ("race_id") REFERENCES "public"."bg3_races"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bg3_builds" ADD CONSTRAINT "bg3_builds_background_id_bg3_backgrounds_id_fk" FOREIGN KEY ("background_id") REFERENCES "public"."bg3_backgrounds"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bg3_subclasses" ADD CONSTRAINT "bg3_subclasses_class_id_bg3_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."bg3_classes"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "builds" ADD CONSTRAINT "builds_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "builds" ADD CONSTRAINT "builds_class_id_poe2_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."poe2_classes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "comments" ADD CONSTRAINT "comments_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guides" ADD CONSTRAINT "guides_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guides" ADD CONSTRAINT "guides_build_id_builds_id_fk" FOREIGN KEY ("build_id") REFERENCES "public"."builds"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "guides" ADD CONSTRAINT "guides_class_id_poe2_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."poe2_classes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "saved_builds" ADD CONSTRAINT "saved_builds_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "saved_builds" ADD CONSTRAINT "saved_builds_build_id_builds_id_fk" FOREIGN KEY ("build_id") REFERENCES "public"."builds"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tier_lists" ADD CONSTRAINT "tier_lists_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "votes" ADD CONSTRAINT "votes_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "account_user_id_idx" ON "accounts" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "bg3_build_author_idx" ON "bg3_builds" USING btree ("author_id");--> statement-breakpoint
CREATE INDEX "bg3_build_class_idx" ON "bg3_builds" USING btree ("class_id");--> statement-breakpoint
CREATE INDEX "bg3_build_origin_idx" ON "bg3_builds" USING btree ("origin");--> statement-breakpoint
CREATE UNIQUE INDEX "bg3_build_slug_idx" ON "bg3_builds" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "bg3_build_public_idx" ON "bg3_builds" USING btree ("is_public");--> statement-breakpoint
CREATE INDEX "bg3_build_featured_idx" ON "bg3_builds" USING btree ("is_featured");--> statement-breakpoint
CREATE INDEX "bg3_build_created_idx" ON "bg3_builds" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "bg3_item_type_idx" ON "bg3_items" USING btree ("type");--> statement-breakpoint
CREATE INDEX "bg3_item_slot_idx" ON "bg3_items" USING btree ("slot");--> statement-breakpoint
CREATE INDEX "bg3_item_act_idx" ON "bg3_items" USING btree ("act");--> statement-breakpoint
CREATE INDEX "bg3_race_parent_idx" ON "bg3_races" USING btree ("parent_race_id");--> statement-breakpoint
CREATE INDEX "bg3_spell_level_idx" ON "bg3_spells" USING btree ("level");--> statement-breakpoint
CREATE INDEX "bg3_spell_name_idx" ON "bg3_spells" USING btree ("name");--> statement-breakpoint
CREATE INDEX "bg3_subclass_class_idx" ON "bg3_subclasses" USING btree ("class_id");--> statement-breakpoint
CREATE UNIQUE INDEX "bg3_subclass_unique" ON "bg3_subclasses" USING btree ("class_id","name");--> statement-breakpoint
CREATE INDEX "build_author_id_idx" ON "builds" USING btree ("author_id");--> statement-breakpoint
CREATE INDEX "build_class_id_idx" ON "builds" USING btree ("class_id");--> statement-breakpoint
CREATE UNIQUE INDEX "build_slug_idx" ON "builds" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "build_public_idx" ON "builds" USING btree ("is_public");--> statement-breakpoint
CREATE INDEX "build_featured_idx" ON "builds" USING btree ("is_featured");--> statement-breakpoint
CREATE INDEX "build_created_at_idx" ON "builds" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "comment_author_id_idx" ON "comments" USING btree ("author_id");--> statement-breakpoint
CREATE INDEX "comment_target_idx" ON "comments" USING btree ("target_type","target_id");--> statement-breakpoint
CREATE INDEX "comment_parent_id_idx" ON "comments" USING btree ("parent_id");--> statement-breakpoint
CREATE INDEX "guide_author_id_idx" ON "guides" USING btree ("author_id");--> statement-breakpoint
CREATE INDEX "guide_build_id_idx" ON "guides" USING btree ("build_id");--> statement-breakpoint
CREATE UNIQUE INDEX "guide_slug_idx" ON "guides" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "guide_published_idx" ON "guides" USING btree ("is_published");--> statement-breakpoint
CREATE INDEX "guide_type_idx" ON "guides" USING btree ("type");--> statement-breakpoint
CREATE INDEX "item_name_idx" ON "poe2_items" USING btree ("name");--> statement-breakpoint
CREATE INDEX "item_type_idx" ON "poe2_items" USING btree ("type");--> statement-breakpoint
CREATE INDEX "item_slot_idx" ON "poe2_items" USING btree ("slot");--> statement-breakpoint
CREATE UNIQUE INDEX "passive_game_id_idx" ON "poe2_passive_nodes" USING btree ("game_id");--> statement-breakpoint
CREATE INDEX "passive_type_idx" ON "poe2_passive_nodes" USING btree ("type");--> statement-breakpoint
CREATE INDEX "skill_name_idx" ON "poe2_skills" USING btree ("name");--> statement-breakpoint
CREATE INDEX "skill_type_idx" ON "poe2_skills" USING btree ("type");--> statement-breakpoint
CREATE INDEX "session_user_id_idx" ON "sessions" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "tier_list_author_id_idx" ON "tier_lists" USING btree ("author_id");--> statement-breakpoint
CREATE UNIQUE INDEX "tier_list_slug_idx" ON "tier_lists" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "tier_list_category_idx" ON "tier_lists" USING btree ("category");--> statement-breakpoint
CREATE UNIQUE INDEX "discord_id_idx" ON "users" USING btree ("discord_id");--> statement-breakpoint
CREATE INDEX "email_idx" ON "users" USING btree ("email");--> statement-breakpoint
CREATE UNIQUE INDEX "vote_user_target_idx" ON "votes" USING btree ("user_id","target_type","target_id");--> statement-breakpoint
CREATE INDEX "vote_target_idx" ON "votes" USING btree ("target_type","target_id");