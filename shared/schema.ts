import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Water supply data types
export const waterSupplyDataSchema = z.object({
  country: z.string(),
  GID_0: z.string(),
  region: z.string(),
  GID_1: z.string(),
  incomeGroup: z.string(),
  improvedSource: z.number().min(0).max(100),
  accessOnPremise: z.number().min(0).max(100),
  availableWhenNeeded: z.number().min(0).max(100),
  contamination: z.number().min(0).max(100),
  safelyManagedDrinkingWater: z.number().min(0).max(100),
});

export type WaterSupplyData = z.infer<typeof waterSupplyDataSchema>;
