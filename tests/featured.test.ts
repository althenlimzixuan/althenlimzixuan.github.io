import { describe, expect, it } from 'vitest';
import { metricValue, splitFeatured } from '../src/lib/featured';
import { loadFixture } from './helpers/loadFixture';

interface Metric {
  label: string;
  value: string;
}

interface Entry {
  id: string;
  data: { featured: boolean; order: number; metrics: Metric[] };
}

interface SplitCase {
  name: string;
  kind: 'split';
  input: { entries: Entry[] };
  expected: { lead: string; others: string[] } | { throws: string };
}

interface MetricCase {
  name: string;
  kind: 'metric';
  input: { metrics: Metric[]; label: string };
  expected: { value: string | null };
}

interface FeaturedFixture {
  description: string;
  cases: (SplitCase | MetricCase)[];
}

const fixture = loadFixture<FeaturedFixture>('tests/unit_test/featured_split.json');
const splitCases = fixture.cases.filter((c): c is SplitCase => c.kind === 'split');
const metricCases = fixture.cases.filter((c): c is MetricCase => c.kind === 'metric');

describe(fixture.description, () => {
  it.each(splitCases)('$name', ({ input, expected }) => {
    if ('throws' in expected) {
      expect(() => splitFeatured(input.entries)).toThrow(expected.throws);
      return;
    }
    const { lead, others } = splitFeatured(input.entries);
    expect(lead.id).toBe(expected.lead);
    expect(others.map((e) => e.id)).toEqual(expected.others);
  });

  it.each(metricCases)('$name', ({ input, expected }) => {
    expect(metricValue(input.metrics, input.label)).toBe(expected.value);
  });
});
