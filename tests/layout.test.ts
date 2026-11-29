import { describe, expect, it } from 'vitest';
import { LAYOUT_RULES, extractStyleBlocks, layoutFailures } from '../scripts/layout-lib.mjs';
import { loadFixture } from './helpers/loadFixture';

interface LayoutCase {
  name: string;
  input: { css: string };
  expected: { failures: string[] };
}

interface LayoutFixture {
  description: string;
  cases: LayoutCase[];
  styleBlocks: {
    input: { html: string };
    expected: { css: string[] };
  };
}

const fixture = loadFixture<LayoutFixture>('tests/unit_test/layout_rules.json');

describe(fixture.description, () => {
  // An emptied fixture would otherwise pass with nothing checked.
  it('has cases to check', () => {
    expect(fixture.cases.length).toBeGreaterThan(0);
  });

  it.each(fixture.cases)('$name', ({ input, expected }) => {
    expect(layoutFailures(input.css)).toEqual([...expected.failures].sort());
  });

  // verify-built-css prints LAYOUT_RULES[id] for each failure: an id with no
  // message would print "undefined" instead of the fix.
  it('has a message for every rule the fixture expects', () => {
    const ids = new Set(fixture.cases.flatMap((c) => c.expected.failures));
    expect([...ids].sort()).toEqual(Object.keys(LAYOUT_RULES).sort());
  });

  it('reads every style block out of built HTML, in order', () => {
    const { input, expected } = fixture.styleBlocks;
    expect(extractStyleBlocks(input.html)).toEqual(expected.css);
  });
});
