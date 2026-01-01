import { pgTable, text, serial, jsonb, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const algorithms = pgTable("algorithms", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(), // e.g., 'bubble-sort', 'linked-list'
  name: text("name").notNull(),
  category: text("category").notNull(), // 'sorting', 'graph', 'dp', 'data-structure'
  description: text("description").notNull(),
  complexity: jsonb("complexity").notNull(), // { time: { best: '', average: '', worst: '' }, space: '' }
});

export const presets = pgTable("presets", {
  id: serial("id").primaryKey(),
  algorithmId: integer("algorithm_id").references(() => algorithms.id),
  name: text("name").notNull(),
  data: jsonb("data").notNull(), // The input array, graph structure, or DS operations
});

export const insertAlgorithmSchema = createInsertSchema(algorithms).omit({ id: true });
export const insertPresetSchema = createInsertSchema(presets).omit({ id: true });

export type Algorithm = typeof algorithms.$inferSelect;
export type InsertAlgorithm = z.infer<typeof insertAlgorithmSchema>;
export type Preset = typeof presets.$inferSelect;
export type InsertPreset = z.infer<typeof insertPresetSchema>;
