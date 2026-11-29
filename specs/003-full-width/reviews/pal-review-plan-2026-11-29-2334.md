# review-plan: 003-full-width (round 2)

Verdict: **minor**. 0 critical, 0 major, 3 minor. Round 1's 10 findings are fixed except as noted below. A round with only minors ends the review: the session applies them and logs "minors applied, no re-review".

## Round 1 fixes checked

| # | Fix | Result |
|---|---|---|
| 1 | `no-paragraph-measure` matches any `,`-split part equal to `main p`; case 15 (`.prose,main p{...}`) | Fixed. Traced case 15 and cases 1 and 9: correct |
| 2 | Every Existing behaviour item has a named shot, test or measured value; new shots for how-i-build and vault | Fixed. Header, footer, hero (`.motif` 959/960 px), thread (8/12/16 px at 400/700/1100 px), cards, scrolly, about, CTA, vault, resume, 404, print all named. Values are right: gutter 16/24/32 halves to 8/12/16; `(width>=60rem)` is 960 px |
| 3 | Hero's scoped `padding-inline` and `margin-inline` removed | Fixed (Task 2 Code, Hero bullet) |
| 4 | `wide-cap` rule, `READING_WIDTH_PX = 608`, cases 17 to 19 | Rule fixed, but it breaks case 2: finding 1 |
| 5 | Gate rows for the grep, `scrollWidth`, print | Fixed. I re-ran the grep: 11 occurrences in `src` today, as the row says. One claim unverified: finding 2 |
| 6 | Fixtures use `(width>=…)`, case 16 the source form, `minmax` regex stated | Fixed. The regex `/minmax\(\s*([\d.]+)(rem|px)\s*,/` does not match `min(...)` or `0`, so cases 12 and 13 pass |
| 7 | Print baseline taken in Task 2 step 2 | Fixed (Test first, Review focus 2, row 65) |
| 8 | Task 2 lists Task 1's files | Fixed |
| 9 | Values from data | Fixed: Task 1 says none, with the id and message sources named. Task 2's failure line adds no file name, so nothing more is needed |
| 10 | `.page` `margin-inline:auto` dropped; case-study rules flagged | Fixed (Code and Summary risk 3) |

## Findings

1. [minor] Fixture case 2 now has the wrong expected value. `good + .page{max-width:68rem}` has a literal 68rem cap (1088 px), which is above `READING_WIDTH_PX`, so `wide-cap` fires too; the result is `["page-capped","wide-cap"]`, not `["page-capped"]`. A correct implementation would fail the test as written. The other cases hold (checked: 3, 4 at 10rem, 6 and 14 use `var(...)`, 17 to 19). - Task 1 Test first, case 2 (check 2, TDD) - Fix: change the expected value to `["page-capped","wide-cap"]`, or use `.page{max-width:var(--w-page)}` for the input (then `removed-token` fires too, so the first is simpler).

2. [minor] Gate row 64 says "the other pages give 320" for `scrollWidth`. Only `/` was measured (phase 002); nothing in the repo shows the others. It is a prediction, not a dry-run result. - Gate dry-runs, row 64 (check 14) - Fix: say "the other pages are measured in Task 2 step 2 before the edit; a page above 320 is a second #46-style bug to read before the fix".

3. [minor] Summary risk 3 says "the landing page has no such rules". True, but the resume uses `.rule-head` (Profile, Selected work, Experience, Skills; `resume.astro` 25 and 36, `ExperienceTimeline` 24, `SkillsMatrix` 29), and these rules now run the full page width (the resume loses its 46rem box), while case-study rules stay 38rem. - Summary risk 3 - Fix: add "the resume's section rules run full width" to the bullet so the owner expects it.

## No new finding

Size, file lists, test files, prove-it commands and commit messages are unchanged and still fit. Task 2's RED still names six ids, consistent with row 62 (`wide-cap` has no hit today).
