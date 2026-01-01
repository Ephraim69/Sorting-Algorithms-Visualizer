import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { db } from "./db";
import { algorithms } from "@shared/schema";
import { eq } from "drizzle-orm";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  app.get(api.algorithms.list.path, async (req, res) => {
    const algos = await storage.getAlgorithms();
    res.json(algos);
  });

  app.get(api.algorithms.get.path, async (req, res) => {
    const algo = await storage.getAlgorithmBySlug(req.params.slug);
    if (!algo) return res.status(404).json({ message: "Algorithm not found" });
    res.json(algo);
  });

  app.get(api.presets.list.path, async (req, res) => {
    const algorithmId = req.query.algorithmId ? Number(req.query.algorithmId) : undefined;
    const items = await storage.getPresets(algorithmId);
    res.json(items);
  });

  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existing = await storage.getAlgorithms();
  if (existing.length === 0) {
    await db.insert(algorithms).values([
      {
        slug: "bubble-sort",
        name: "Bubble Sort",
        category: "sorting",
        description: "A simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.",
        complexity: {
          time: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
          space: "O(1)"
        }
      },
      {
        slug: "insertion-sort",
        name: "Insertion Sort",
        category: "sorting",
        description: "Builds the final sorted array one item at a time. It is much less efficient on large lists than more advanced algorithms such as quicksort, heapsort, or merge sort.",
        complexity: {
          time: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
          space: "O(1)"
        }
      },
      {
        slug: "selection-sort",
        name: "Selection Sort",
        category: "sorting",
        description: "Sorts an array by repeatedly finding the minimum element (considering ascending order) from unsorted part and putting it at the beginning.",
        complexity: {
          time: { best: "O(n²)", average: "O(n²)", worst: "O(n²)" },
          space: "O(1)"
        }
      },
      {
        slug: "merge-sort",
        name: "Merge Sort",
        category: "sorting",
        description: "Divide and Conquer algorithm. It divides the input array into two halves, calls itself for the two halves, and then merges the two sorted halves.",
        complexity: {
          time: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" },
          space: "O(n)"
        }
      }
    ]);
  }
}
