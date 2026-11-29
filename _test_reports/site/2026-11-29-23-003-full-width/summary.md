# Test summary — site, phase 003

Verdict: pass

Commit: 1827fdd (the last commit that changes code) · tree: c68715a03e7e6759c994cb7705a41e0cafa26f39

Every line, and every claim in a note, ends with its source in brackets.

1. Tests: 209 of 209 passed, 0 failed, 0 skipped, in 7 files (facts 126, featured 7, layout 29,
   nav 7, reports 9, schemas 15, scrolly 16). The new `layout.test.ts` holds 26 fixture cases, the
   has-cases guard, the message-per-rule check and the style-block case. [unit_test.html; npm run
   reports, exit 0]
2. Test coverage: n/a. This project's recorded exception to the 80% gate (`project.yaml`
   `harness.overrides`) means no coverage tool is installed. [project.yaml:26-30]
3. Slowest steps: type and content check 7.2 s, build 2.5 s, unit tests 1.1 s, built-CSS check
   0.1 s (this site has no API calls). Largest built pages: `index.html` 19.6 KB of HTML and
   12.9 KB of linked CSS (13.1 KB in phase 002); `work/etp/index.html` 19.5 KB and 5.9 KB.
   [regression.html; profiling.html]
4. Speed against the previous code: the paired local check is a recorded skip, because `CLAUDE.md`
   records that local Lighthouse timing on this PC is not trustworthy. CI's Lighthouse (3 runs per
   page) is compared instead. Median performance, base → new: `/` 97 → 97, `/work/etp/` 98 → 98,
   `/work/ellovia-vault/` 98 → 98, `/how-i-build/` 98 → 98, `/resume/` 98 → 98 (no change; 5
   points lower would block). Accessibility is 100 on every page in both. [lighthouse.md; CI
   quality runs 46272378697 and 46280922800]
5. Regression: passed. Unit tests, `astro check`, build and the built-CSS check (now including the
   layout rules) all exited 0. [regression.html]
6. Load test: not requested. [phase-state.yaml load_test: false]
7. Not applicable: test coverage (above); load test (not requested).

Notes

- The raw `vitest.json` the command also writes is not committed, since it holds this PC's folder
  paths; the unit page carries its numbers. [git ls-files _test_reports/site/2026-11-29-23-003-full-width]
- The report command ran on 4117135, whose code is 1827fdd: the commits after 1827fdd change only
  `specs/` and `doc/`. [git log 1827fdd..4117135 -- src scripts tests: empty; npm run reports, exit 0]
