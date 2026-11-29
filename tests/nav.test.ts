import { describe, expect, it } from 'vitest';
import { currentState, type NavLink } from '../src/lib/nav';
import { loadFixture } from './helpers/loadFixture';

interface NavCase {
  name: string;
  input: { pathname: string; link: NavLink };
  expected: 'page' | 'true' | null;
}

interface NavFixture {
  description: string;
  cases: NavCase[];
}

const fixture = loadFixture<NavFixture>('tests/unit_test/nav_current.json');

describe(fixture.description, () => {
  it('has cases', () => {
    expect(fixture.cases.length).toBeGreaterThan(0);
  });

  it.each(fixture.cases)('$name', ({ input, expected }) => {
    expect(currentState(input.pathname, input.link) ?? null).toBe(expected);
  });
});
