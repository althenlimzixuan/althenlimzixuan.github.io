# review-tests: 002-lfpv-in-portfolio (round 2)

Verdict: minor (0 critical, 0 major, 1 minor). Report checks 3-7 and 11 skipped (reports not made yet). `npx vitest run`: 6 files, 174 tests, all pass.

1. [minor] The new nav test covers `currentState` only. Nothing pins that `SiteHeader.astro` passes `section: '/work/'` on the Work link, so removing it would leave the test green and bring the bug back. Optional, since the repo has no render harness. - src/components/SiteHeader.astro:7-11, tests/nav.test.ts - Fix: optional, add a `facts` phrase `section: '/work/'` for `src/components/SiteHeader.astro`, or accept the built-HTML check recorded in the phase log.

Round-1 findings, judged:
- Tests F2 (resume link text): fixed. `<a href="/work/ellovia-vault/">Read the case study →</a>` is now a `present` phrase (vault_facts.json:164).
- Tests F3 (first name barred on the landing card): fixed. `Family Password` and `Lim Family` are now absent phrases in landing_selected_work.json:58,62.
- Tests F1 (no render-level test for the compact card): dismissed. Accepted. The repo has no render harness. `splitFeatured` and `metricValue` are unit-tested, and the guard phrases and the 400 px screenshots cover the rest.
- Errors F2 (an emptied fixture passes while checking nothing): fixed. tests/facts.test.ts:32-35 asserts `present.length > 0` for each of the three fixtures.
- Errors F1 (a missing "State" metric drops the line silently): dismissed. Accepted. The drop is by design, and the null case is tested in featured_split.json.

New nav test:
- tests/nav.test.ts loads tests/unit_test/nav_current.json through `loadFixture`, with an explicit non-empty guard.
- It has 5 cases with real assertions: exact page gives "page"; another case study gives "true" (this pins the bug); a page outside the section gives null; and two cases for a link with no section.
- `src/lib/nav.ts` has no Astro imports, so Vitest can load it. The `?? null` mapping in the test matches the fixture's null.
- The only gap is the wiring in finding 1.

Every ending (check 10): not applicable, no run, session or job outcomes in this phase.
