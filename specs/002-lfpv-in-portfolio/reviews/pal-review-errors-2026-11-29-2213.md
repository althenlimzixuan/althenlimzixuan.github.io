# review-errors: 002-lfpv-in-portfolio

Verdict: minor

1. [minor] A compact card whose project has no metric labelled exactly "State" drops its state line with no build warning. A typo or case change in the label hides the line silently. The behaviour is deliberate and tested (the null case in tests/unit_test/featured_split.json), and nothing is lost except that line. - src/components/FeaturedProject.astro:53-60, src/lib/featured.ts:38-40 - Fix: optional. Add a test that every featured non-lead project's `State` metric exists, or accept the graceful drop as designed.

2. [minor] The facts test runs `it.each` over `expected.present` and `expected.absent`. A fixture whose arrays are emptied or mistyped would register no tests, so the file would pass while checking nothing. The three fixtures are non-empty today. - tests/facts.test.ts:28-38 - Fix: optional. Add `expect(fixture.expected.present.length).toBeGreaterThan(0)`.

Checked and fine:
- `splitFeatured` throws a clear error when no project is featured, so the build fails loudly and the landing page is never blank. Its order and id tie-break is deterministic (src/lib/featured.ts:23-35).
- Frontmatter goes through the zod schema, so a missing field fails the build.
- No catch blocks, no swallowed errors, and no network or subprocess calls in the diff.
- The resume.astro and Lighthouse URL changes add no error paths.
