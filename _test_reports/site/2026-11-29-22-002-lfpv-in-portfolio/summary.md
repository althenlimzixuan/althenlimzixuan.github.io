# Test summary — site, phase 002

Verdict: pass

Commit: 9cfdd8a (the last commit that changes code) · tree: 5fbe63d4aa907b49f6ffa9775cc58143aa44e161

Every line, and every claim in a note, ends with its source in brackets.

1. Tests: 180 of 180 passed, 0 failed, 0 skipped, in 6 files (facts 126, featured 7, nav 7,
   reports 9, schemas 15, scrolly 16). [unit_test.html; npm run reports, exit 0]
2. Test coverage: n/a. This project's recorded exception to the 80% gate (`project.yaml`
   `harness.overrides`) means no coverage tool is installed. [project.yaml:25-29]
3. Slowest steps: type and content check 7.0 s, build 2.6 s, unit tests 1.0 s (this site has no
   API calls). Largest built pages: `index.html` 19.6 KB of HTML and 13.1 KB of linked CSS;
   `work/etp/index.html` 19.5 KB and 5.8 KB; the new `work/ellovia-vault/index.html` 12.4 KB and
   5.8 KB. [regression.html; profiling.html]
4. Speed against the previous code: the paired local check is a recorded skip, because `CLAUDE.md`
   records that local Lighthouse timing on this PC is not trustworthy. CI's Lighthouse (3 runs per
   page) is compared instead. Median performance, base → new: `/` 97 → 97, `/work/etp/` 98 → 98,
   `/how-i-build/` 98 → 98, `/resume/` 98 → 98 (no change; 5 points lower would block). The new
   `/work/ellovia-vault/` scores 98. Accessibility is 100 on every page in both. Coverage since the
   last report: n/a. [lighthouse.md; CI quality runs 46137084489 and 46272378697]
5. Regression: passed. Unit tests, `astro check`, build and the built-CSS check all exited 0.
   [regression.html]
6. Load test: not requested. [phase-state.yaml load_test: false]
7. Not applicable: test coverage (above); load test (not requested).

Notes

- The raw `vitest.json` the command also writes is not committed, since it holds this PC's folder
  paths; the unit page carries its numbers. [git ls-files _test_reports/site/2026-11-29-22-002-lfpv-in-portfolio: five files, no vitest.json]
- The final run is the report command on 9cfdd8a. [npm run reports, exit 0; phase-log.md, 2026-11-29 22:26]
