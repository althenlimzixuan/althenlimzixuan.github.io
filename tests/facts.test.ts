import { describe, expect, it } from 'vitest';
import { loadFixture, readRepoFile } from './helpers/loadFixture';

interface Claim {
  file: string;
  text: string;
}

interface FactsFixture {
  description: string;
  expected: { present: Claim[]; absent: Claim[] };
}

// One fixture per set of claims: the facts each page states, checked against
// the source files that state them.
const FIXTURES = [
  'tests/unit_test/etp_facts.json',
  'tests/unit_test/vault_facts.json',
  'tests/unit_test/landing_selected_work.json',
  'tests/unit_test/site_header.json',
];

// Prose in .mdx and .astro files wraps mid-sentence, so a phrase is matched
// against the file with every run of whitespace collapsed to one space.
function flattened(file: string): string {
  return readRepoFile(file).replace(/\s+/g, ' ');
}

describe.each(FIXTURES)('facts in %s', (path) => {
  const fixture = loadFixture<FactsFixture>(path);

  describe(fixture.description, () => {
    // An emptied fixture would otherwise pass with nothing checked.
    it('has claims to check', () => {
      expect(fixture.expected.present.length).toBeGreaterThan(0);
    });

    it.each(fixture.expected.present)('states "$text" in $file', ({ file, text }) => {
      expect(flattened(file)).toContain(text);
    });

    it.each(fixture.expected.absent)('does not state "$text" in $file', ({ file, text }) => {
      expect(flattened(file)).not.toContain(text);
    });
  });
});
