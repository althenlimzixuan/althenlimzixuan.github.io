# review-tests: 002-lfpv-in-portfolio

Verdict: minor (checks 3-7 and 11 only; 0 critical, 0 major, 2 minor)

Checked:
- Check 6 (fresh): `summary.md` tree 5fbe63d4aa907b49f6ffa9775cc58143aa44e161 equals `git rev-parse 9cfdd8a^{tree}`. The last code-changing commit by the harness command is 9cfdd8a. All five report files exist, are non-empty and are tracked.
- Check 4 (tests pass): `unit_test.html` shows 180 passed, 0 failed, 0 skipped. Per-file counts (126, 7, 7, 9, 15, 16) sum to 180 and match summary line 1. The six files match `tests/*.test.ts`. `regression.html` shows all four commands with exit 0, matching summary line 5.
- Check 3 and 7 (coverage n/a): `project.yaml:25-29` holds the recorded override of the 80% gate with a reason. Summary line 2 is accepted as "n/a" with its reason. Load test is "not requested" and `phase-state.yaml:12` has `load_test: false`.
- Check 5 (performance): this is a web page project, so the Lighthouse rule applies. `lighthouse.md` compares base against final, 3 runs per page: `/` 97 to 97, `/work/etp/` 98 to 98, `/how-i-build/` 98 to 98, `/resume/` 98 to 98. The new page scores 98. No page dropped, so no 5-point regression. The paired local check is a recorded skip, with a reason that `CLAUDE.md` supports (local Lighthouse timing not trustworthy). CI's 3-run medians stand in for it, so this is acceptable.
- Base claim: `git diff --stat a461fb3 3f3e110 -- src` shows only `etp.mdx` and `resume.astro`, one line each, as `lighthouse.md` says. 3f3e110 is the merge-base with origin/dev.
- Check 11 (citations): each numbered line has a bracketed source. Slowest steps (7.0, 2.6, 1.0 s) and the page sizes (19.6/13.1, 19.5/5.8, 12.4/5.8 KB) match `regression.html` and `profiling.html`.

Findings:

1. [minor] The note "The raw `vitest.json` ... is not committed" cites `scripts/reports.mjs`. That file only reads and parses `vitest.json` (lines 57, 86). It does not show that the file is left out of git. The file is in fact untracked (`git ls-files _test_reports` lists five files, no `vitest.json`), but the source does not show why. - `_test_reports/site/2026-11-29-22-002-lfpv-in-portfolio/summary.md` (Notes, first bullet) - Fix: cite `.gitignore` or `git ls-files _test_reports`, or name the code that removes the file.

2. [minor] The note "free memory at 4.0 GiB" cites `pal-harness mem, exit 0`. I found no phase-log entry of that run (grep in `specs/002-lfpv-in-portfolio/phase-log.md` returned nothing), so the figure is unverifiable from the repo. - `summary.md` (Notes, second bullet) - Fix: log the `pal-harness mem` output with `pal-harness log`, or drop the figure.

Not verified: CI run ids 46137084489 and 46272378697 and their Lighthouse scores need network access (`gh run download`), which this review does not do. They are the only source for check 5. The session should confirm them against the artifacts if it has not.
