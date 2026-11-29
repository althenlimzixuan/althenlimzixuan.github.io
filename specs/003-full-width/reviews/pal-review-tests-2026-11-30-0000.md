# review-tests: 003-full-width (round 3, reports)

Verdict: none

Checks 3-7 and 11 done against `_test_reports/site/2026-11-29-23-003-full-width/`.

none: nothing worth changing. What I checked:

- Check 3 (coverage): n/a, recorded with its reason. `project.yaml:26-30` holds the 80% override. `test_coverage.html` is absent, and that is accepted because summary line 2 records n/a.
- Check 4 (tests pass): `unit_test.html` shows 209 passed, 0 failed, 0 skipped.
  - Per-file counts match `summary.md` line 1: facts 126, featured 7, layout 29, nav 7, reports 9, schemas 15, scrolly 16. The 7 files sum to 209.
  - I re-ran `npx vitest run` and got 7 files and 209 tests passed.
  - The layout split in line 1 (26 cases, the guard, the message check and the style-block case) matches `tests/layout.test.ts` and the fixture: 26 + 3 = 29.
  - `regression.html` shows every check at exit 0: unit tests, astro check, build, built-CSS check.
- Check 5 (performance): the paired local check is a recorded skip, reasoned from `CLAUDE.md` (local timing untrustworthy). CI Lighthouse is used instead.
  - The base run 46272378697 (9cfdd8a) is compared with the final run 46280922800. I confirmed the final run is success on 4117135 with `gh run view`.
  - Medians are unchanged (97 / 98 on all pages) with 3 runs per page, so there is no drop of 5 points or more.
  - `lighthouse.md` says the base is phase 002's final run, and it shows the base code equals the phase's `origin/dev` code.
  - I did not re-download the Lighthouse artifacts; I took the run numbers as cited.
- Check 6 (fresh): the `summary.md` tree `c68715a0...` equals `git rev-parse 1827fdd^{tree}`. 1827fdd is also the last code commit (`git log -1 -- . ':(exclude)_test_reports' ':(exclude)specs' ':(exclude)doc' ':(exclude)_feedbacks'`). `git log 1827fdd..HEAD -- src scripts tests` is empty. All five files are committed and non-empty.
- Check 7: n/a items (coverage, load test) are recorded with reasons. `phase-state.yaml:12` has `load_test: false`. The Lighthouse tooling is CI, recorded.
- Check 11 (claims cite sources): every numbered line and note ends with a bracketed source.
  - The profiling numbers match `profiling.html`: index.html 19.6 KB with 12.9 KB CSS, etp 19.5 KB with 5.9 KB CSS.
  - The "13.1 KB in phase 002" figure matches phase 002's profiling.html.
  - The timings match `regression.html`: 7.2, 2.5, 1.1, 0.1 s.
  - The `project.yaml:26-30` line range is right.
  - The claim that `vitest.json` is not committed matches `git ls-files`.
