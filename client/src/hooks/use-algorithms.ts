import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useAlgorithms() {
  return useQuery({
    queryKey: [api.algorithms.list.path],
    queryFn: async () => {
      const res = await fetch(api.algorithms.list.path);
      if (!res.ok) throw new Error("Failed to fetch algorithms");
      return api.algorithms.list.responses[200].parse(await res.json());
    },
  });
}

export function useAlgorithm(slug: string) {
  return useQuery({
    queryKey: [api.algorithms.get.path, slug],
    queryFn: async () => {
      const url = buildUrl(api.algorithms.get.path, { slug });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch algorithm");
      return api.algorithms.get.responses[200].parse(await res.json());
    },
    enabled: !!slug,
  });
}

export function usePresets(algorithmId?: number) {
  return useQuery({
    queryKey: [api.presets.list.path, algorithmId],
    queryFn: async () => {
      // Build query string manually or use a helper if params are complex
      // Simple optional param handling:
      const path = api.presets.list.path + (algorithmId ? `?algorithmId=${algorithmId}` : "");
      const res = await fetch(path);
      if (!res.ok) throw new Error("Failed to fetch presets");
      return api.presets.list.responses[200].parse(await res.json());
    },
  });
}
