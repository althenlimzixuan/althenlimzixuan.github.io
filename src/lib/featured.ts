/**
 * Which projects the landing page features, and in what order.
 *
 * Kept free of Astro imports so Vitest can load it (as with
 * src/content/schemas.ts): the component passes in what getCollection returns.
 */

interface Featurable {
  id: string;
  data: { featured: boolean; order: number };
}

interface Metric {
  label: string;
  value: string;
}

/**
 * Splits the featured projects into the lead (lowest `order`) and the rest,
 * in order. Ties on `order` are broken by `id`, so every build picks the same
 * lead whatever order the collection is read in.
 */
export function splitFeatured<T extends Featurable>(entries: T[]): { lead: T; others: T[] } {
  const featured = entries
    .filter((e) => e.data.featured)
    .sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));

  const [lead, ...others] = featured;
  if (!lead) {
    throw new Error(
      'No featured project found. At least one entry in src/content/projects must set featured: true.',
    );
  }
  return { lead, others };
}

/** The value of the metric with this label, or null when the project has none. */
export function metricValue(metrics: Metric[], label: string): string | null {
  return metrics.find((m) => m.label === label)?.value ?? null;
}
