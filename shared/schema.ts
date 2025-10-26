import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  displayName: text("display_name").notNull(),
  photoUrl: text("photo_url"),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const preferenceSchema = z.object({
  subject: z.string(),
  mood: z.enum(["focus", "chill"]),
  partnerType: z.enum(["boy", "girl", "both"]),
});

export type Preference = z.infer<typeof preferenceSchema>;

export const peerSchema = z.object({
  id: z.string(),
  displayName: z.string(),
  photoUrl: z.string().optional(),
  isMuted: z.boolean(),
  isCameraOff: z.boolean(),
  isAudioMuted: z.boolean(),
});

export type Peer = z.infer<typeof peerSchema>;
