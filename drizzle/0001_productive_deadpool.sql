CREATE TABLE "bg3_feats" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"name" varchar(64) NOT NULL,
	"description" text,
	"prerequisites" json,
	"benefits" json,
	CONSTRAINT "bg3_feats_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "bg3_planner_builds" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"user_id" varchar(36),
	"name" varchar(128) DEFAULT 'Untitled Build',
	"race_id" varchar(36),
	"background_id" varchar(36),
	"origin" varchar(64),
	"ability_scores" json,
	"skill_proficiencies" json,
	"level_progression" json,
	"equipment" json,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	"expires_at" timestamp
);
--> statement-breakpoint
ALTER TABLE "bg3_planner_builds" ADD CONSTRAINT "bg3_planner_builds_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;