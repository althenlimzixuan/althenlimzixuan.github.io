# review-tests: 003-full-width

Verdict: minor

Report checks 3-7 and 11 skipped (reports not made yet). The 80% gate does not apply (project override).

1. [minor] The two behaviour changes made during the build have no guard. These are the nested `.page` that adds no second margin, and the eyebrow's `max-width: none` opt-out. The layout checker cannot see either. A reintroduced double margin on `/work/etp/` would pass `verify:css` - `specs/003-full-width/phase-log.md:41` (the evidence is a one-off render measurement) - Fix: either add a `layoutFailures` rule for a nested `.page` margin, or record both in the sign-off as render-checked only.
2. [minor] The `verify-built-css.mjs` wiring has no automated test. It joins `dist/_astro/*.css` and the `<style>` blocks of every page, then maps ids to messages. Only `layout-lib.mjs` is unit-tested. The RED/GREEN run of `npm run verify:css` in the phase log is the only evidence, and that is acceptable for a script - `scripts/verify-built-css.mjs:98-109`, `tests/layout.test.ts` - Fix: none required; at most note that the wiring is proven by the log.
3. [minor] Rule gaps that are not exercised. `wide-cap` and `page-capped` only see literal `max-width` and `max-inline-size` declarations. A cap inside `min()` or `clamp()`, or written as `width:`, passes. A `minmax` minimum in `vw` or `ch` also passes. No fixture case documents these as known limits - `scripts/layout-lib.mjs:73-79,118-122`, `tests/unit_test/layout_rules.json` - Fix: add a note, or a "not detected" case, so the limit is visible.
4. [minor] `.page` detection (`/\.page(?![\w-])/`) also matches `.page` inside selectors such as `.page:hover` or `.x .page`. Cases 3 and 4 cover only the none-value and the `.page-x` class. The nested-page selector shape is untested - `tests/unit_test/layout_rules.json` cases 3-4 - Fix: optional extra case.

## Checks

1. Planned tests exist. `tests/layout.test.ts`, `tests/unit_test/layout_rules.json` and `scripts/layout-lib.mjs` are all in the diff.
   - The test loads the fixture through `loadFixture`.
   - All 19 planned cases are present, with names and expected ids as in the plan.
   - The styleBlocks case is present. The has-cases guard stops an emptied fixture from passing.
   - The assertions compare real output with the expected ids and are not trivially true.
   - I ran `npx vitest run tests/layout.test.ts` and got 21 passed, which matches the log.
   - The RED evidence (module not found) and the GREEN evidence are recorded in the phase log (lines 31-32, 36-38).
2. Spec coverage. The spec's seven test-script steps are manual render checks, because the repo has no render harness (the plan says so).
   - Step 1: 32 px margins at 1440 px are measured (phase log line 41) and shown in `task-2-landing-1440.png`.
   - Step 2: shown in the screenshots; `.motif` is measured at 959 and 960 px.
   - Step 3: 4 service columns at 1440 px, measured.
   - Step 4: shown in the landing screenshots.
   - Step 5: `task-2-etp-2560.png`, `task-2-resume-1440.png` and `task-2-404-1440.png` exist.
   - Step 6: scrollWidth equals clientWidth on all 6 pages. The automated part is `grid-min-too-wide` (#46).
   - Step 7: `task-2-resume-print-before.png` and `task-2-resume-print.png` are byte-identical (`cmp` says same).
   - Uncovered by an automated test: caps removed and margin present are covered by `verify:css`. The thread offsets and the nested `.page` are covered by log measurements only (finding 1).
8. Fixtures. A single fixture file is shared by all cases. There are no error-path bodies.
9. `ci-test-summary` is not on.
10. Every ending tested. Not applicable: there are no runs, sessions or jobs with outcomes in this phase.
