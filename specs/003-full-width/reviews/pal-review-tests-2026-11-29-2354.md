# review-tests: 003-full-width (round 2)

Verdict: none

Checked commit 1827fdd against round 1's four findings. Report checks 3-7 and 11 skipped (reports not made yet).

1. Finding 3 (rule gaps): fixed.
   - Fixture cases 20-26 exist: ch, em, `min()`, another custom property, wrong gutter breakpoint, print-only paragraph width, print-only gutter.
   - Each expects the right rule id (`wide-cap`, `gutter-steps`, `no-paragraph-measure`, `no-gutter`) in `tests/unit_test/layout_rules.json`.
   - The code in `scripts/layout-lib.mjs` implements each: `withinReadingWidth`, `screenOnly` and `gutterStepAt`.
   - The new test "has a message for every rule the fixture expects" is in `tests/layout.test.ts`.
   - I ran `npx vitest run tests/layout.test.ts`: 29 passed, matching the phase-log line 61.
   - RED for the 7 cases is named in the phase log line 60.
2. Findings 1 and 2: parked. The two lines are in `doc/later.md` with the source named. Accepted.
3. Finding 4: dismissed as by design. Accepted. No change to a journey or contract.

Known limit, already parked in `doc/later.md`: `grid-min-too-wide` reads only rem and px minimums.
