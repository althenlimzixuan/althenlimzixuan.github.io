# review-tests: 002-lfpv-in-portfolio

Verdict: minor (0 critical, 0 major, 3 minor). Report checks 3-7 and 11 skipped (reports not made yet; the 80% gate has a recorded exception).

Checked: `npx vitest run` gives 5 files, 162 tests, all pass (22:13 run on the branch head).

1. [minor] Compact-card behaviour has no render-level test. `landing_selected_work.json` only greps the component for `class="others"`, `splitFeatured(` and `metricValue(`. The logic (`splitFeatured`, `metricValue`) is unit-tested, but nothing checks that the State line is omitted when `metricValue` returns null, or that no stats grid or stack chips appear in the compact card. Review focus item 2 is covered only at function level. - tests/unit_test/landing_selected_work.json:5-16 - Fix: add a `present`/`absent` phrase for the conditional State line, or accept the manual 400 px look (screens/task-2-landing-*.png) as the check.
2. [minor] Spec step 9 expects the resume link text "Read the case study →"; the fixture pins only `href="/work/ellovia-vault/"` and `<h3>Ellovia Vault</h3>`. - tests/unit_test/vault_facts.json (resume.astro entries) - Fix: add `Read the case study →` as a `present` phrase in `src/pages/resume.astro`.
3. [minor] Spec step 7 says the "small group of family testers" is named with no one; `Family Password` and `Lim Family` are barred only in `ellovia-vault.mdx` and `resume.astro`. They are not barred in `FeaturedProject.astro` or `index.astro`, where the new landing card renders. Low risk, because the card text comes from the mdx tagline. - tests/unit_test/vault_facts.json:165-206 - Fix: optional, add the same two absent phrases for `src/components/FeaturedProject.astro`.

Checks done:
- Planned test files exist and use fixtures. `tests/facts.test.ts` loops over three fixtures. `tests/featured.test.ts` uses `featured_split.json`: 5 split cases and 2 metric cases, matching the plan. All assert real values. The tie-break and no-featured-throws cases are present.
- `landing_selected_work.json` and `vault_facts.json` (50 phrases) are in the plan and load through `loadFixture`. Fixtures are not copied per test. There are no error-path (4xx/5xx) fixtures in this phase.
- Spec test script coverage: step 1 (card, State and link text; partly at render level, finding 1), 2, 3 (metrics, PostgreSQL and libsodium present, Django absent), 4 (liveUrl null, URL phrases absent), 5 and 6 (keyboard, ciphertext plus taken-over limit, no master password, 72-hour hold, Notify), 7 (all limitation phrases), 8 (`Family Password` absent) and 10 (`etp_facts.json` still runs) are covered by facts. Step 9 is partly covered (finding 2). Visual steps are covered by Look screenshots, not tests, which is fine for a static site.
- Every ending (check 10): not applicable, no run, session or job outcomes in this phase.
- `.lighthouserc.json` carries the new URL (diff). Pinning that URL in the facts fixture is in the plan, but it was not seen in the first 60 fixture lines read. It was not verified.
