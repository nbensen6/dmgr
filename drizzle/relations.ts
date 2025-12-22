import { relations } from "drizzle-orm/relations";
import { bg3Classes, bg3Subclasses, users, builds, poe2Classes, comments, guides, votes, sessions, tierLists, bg3Builds, bg3Backgrounds, bg3Races, savedBuilds, accounts } from "./schema";

export const bg3SubclassesRelations = relations(bg3Subclasses, ({one, many}) => ({
	bg3Class: one(bg3Classes, {
		fields: [bg3Subclasses.classId],
		references: [bg3Classes.id]
	}),
	bg3Builds: many(bg3Builds),
}));

export const bg3ClassesRelations = relations(bg3Classes, ({many}) => ({
	bg3Subclasses: many(bg3Subclasses),
	bg3Builds: many(bg3Builds),
}));

export const buildsRelations = relations(builds, ({one, many}) => ({
	user: one(users, {
		fields: [builds.authorId],
		references: [users.id]
	}),
	poe2Class: one(poe2Classes, {
		fields: [builds.classId],
		references: [poe2Classes.id]
	}),
	guides: many(guides),
	savedBuilds: many(savedBuilds),
}));

export const usersRelations = relations(users, ({many}) => ({
	builds: many(builds),
	comments: many(comments),
	guides: many(guides),
	votes: many(votes),
	sessions: many(sessions),
	tierLists: many(tierLists),
	bg3Builds: many(bg3Builds),
	savedBuilds: many(savedBuilds),
	accounts: many(accounts),
}));

export const poe2ClassesRelations = relations(poe2Classes, ({many}) => ({
	builds: many(builds),
	guides: many(guides),
}));

export const commentsRelations = relations(comments, ({one}) => ({
	user: one(users, {
		fields: [comments.authorId],
		references: [users.id]
	}),
}));

export const guidesRelations = relations(guides, ({one}) => ({
	user: one(users, {
		fields: [guides.authorId],
		references: [users.id]
	}),
	build: one(builds, {
		fields: [guides.buildId],
		references: [builds.id]
	}),
	poe2Class: one(poe2Classes, {
		fields: [guides.classId],
		references: [poe2Classes.id]
	}),
}));

export const votesRelations = relations(votes, ({one}) => ({
	user: one(users, {
		fields: [votes.userId],
		references: [users.id]
	}),
}));

export const sessionsRelations = relations(sessions, ({one}) => ({
	user: one(users, {
		fields: [sessions.userId],
		references: [users.id]
	}),
}));

export const tierListsRelations = relations(tierLists, ({one}) => ({
	user: one(users, {
		fields: [tierLists.authorId],
		references: [users.id]
	}),
}));

export const bg3BuildsRelations = relations(bg3Builds, ({one}) => ({
	user: one(users, {
		fields: [bg3Builds.authorId],
		references: [users.id]
	}),
	bg3Background: one(bg3Backgrounds, {
		fields: [bg3Builds.backgroundId],
		references: [bg3Backgrounds.id]
	}),
	bg3Class: one(bg3Classes, {
		fields: [bg3Builds.classId],
		references: [bg3Classes.id]
	}),
	bg3Race: one(bg3Races, {
		fields: [bg3Builds.raceId],
		references: [bg3Races.id]
	}),
	bg3Subclass: one(bg3Subclasses, {
		fields: [bg3Builds.subclassId],
		references: [bg3Subclasses.id]
	}),
}));

export const bg3BackgroundsRelations = relations(bg3Backgrounds, ({many}) => ({
	bg3Builds: many(bg3Builds),
}));

export const bg3RacesRelations = relations(bg3Races, ({many}) => ({
	bg3Builds: many(bg3Builds),
}));

export const savedBuildsRelations = relations(savedBuilds, ({one}) => ({
	build: one(builds, {
		fields: [savedBuilds.buildId],
		references: [builds.id]
	}),
	user: one(users, {
		fields: [savedBuilds.userId],
		references: [users.id]
	}),
}));

export const accountsRelations = relations(accounts, ({one}) => ({
	user: one(users, {
		fields: [accounts.userId],
		references: [users.id]
	}),
}));