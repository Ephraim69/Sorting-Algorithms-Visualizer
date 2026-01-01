import { z } from 'zod';
import { insertAlgorithmSchema, insertPresetSchema, algorithms, presets } from './schema';

export const errorSchemas = {
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
};

export const api = {
  algorithms: {
    list: {
      method: 'GET' as const,
      path: '/api/algorithms',
      responses: {
        200: z.array(z.custom<typeof algorithms.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/algorithms/:slug',
      responses: {
        200: z.custom<typeof algorithms.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
  presets: {
    list: {
      method: 'GET' as const,
      path: '/api/presets',
      input: z.object({ algorithmId: z.coerce.number().optional() }).optional(),
      responses: {
        200: z.array(z.custom<typeof presets.$inferSelect>()),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
