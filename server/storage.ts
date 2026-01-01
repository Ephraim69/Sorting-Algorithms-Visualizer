import { db } from "./db";
import { algorithms, presets, type Algorithm, type Preset } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getAlgorithms(): Promise<Algorithm[]>;
  getAlgorithmBySlug(slug: string): Promise<Algorithm | undefined>;
  getPresets(algorithmId?: number): Promise<Preset[]>;
}

export class DatabaseStorage implements IStorage {
  async getAlgorithms(): Promise<Algorithm[]> {
    return await db.select().from(algorithms);
  }
  async getAlgorithmBySlug(slug: string): Promise<Algorithm | undefined> {
    const [algo] = await db.select().from(algorithms).where(eq(algorithms.slug, slug));
    return algo;
  }
  async getPresets(algorithmId?: number): Promise<Preset[]> {
    if (algorithmId) {
      return await db.select().from(presets).where(eq(presets.algorithmId, algorithmId));
    }
    return await db.select().from(presets);
  }
}

export const storage = new DatabaseStorage();
