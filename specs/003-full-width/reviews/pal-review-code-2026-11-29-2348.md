# review-code: 003-full-width

Verdict: minor (0 critical, 0 major, 2 minor)

1. [minor] The `gutter-steps` rule checks the three `--gutter` values but not the breakpoints they start at, though its message and CLAUDE.md say "from 40rem" and "from 64rem". A margin that jumps at the wrong width passes `verify:css`. - scripts/layout-lib.mjs:~96 (`steps.every(...)` tests only `--gutter:<value>`) - Fix: also assert each step sits inside its `@media (min-width/width>=…)` block, or reword the message to say only the values are checked.

2. [minor] The `wide-cap` rule reads only bare `rem` and `px` lengths (`lengthPx`). A cap written as `calc()`, `min()`, `ch`, `vw` or a custom property wider than 38rem passes silently. The fixture has no case for it. - scripts/layout-lib.mjs:`lengthPx`, `wide` - Fix: accept the gap and record it in the file header, or add `ch` and `em` conversion.

Checked, no finding:
- Spec behaviour: `.page` has no cap and takes `padding-inline: var(--gutter)`. `--gutter` is 1rem, then 1.5rem from 40rem, then 2rem from 64rem. `main p, .prose` is the single home of the 38rem reading width. `--w-page` and `--w-hero` are deleted, and a grep of `src` finds no use (tokens.css, global.css:88-108).
- Hero: no `padding-inline` in the scoped rule, so `.page` supplies the margin (a scoped rule would outrank it). The wide grid and motif are unchanged.
- #46: `minmax(min(19rem, 100%), 1fr)` (ServiceList.astro:42). `FeaturedProject`'s `9rem` minimum is under the 288 px limit. `Hero` uses `minmax(0, 1fr)`.
- Nested `.page .page { padding-inline: 0 }` (global.css:~96): both Task 2 calls are sound. The nested rule's specificity (0,2,0) beats `.page`, and the print `.page { padding: 0 }` rule still applies. The case-study eyebrow opts out with `max-width: none`, so it is a one-line label. `.page .page` is also one place, not per component.
- Thread: `::before` and `::after` now use `calc(var(--gutter)/2)`. The tick ends where the text starts, since the thread section's own padding is the gutter.
- Print: the resume print override is intact, and the `@media not print` wrapper in resume.astro stays correct.
- Built-CSS rules: the minifier-safe forms are covered, namely `main p,.prose` merged, `(width>=40rem)` and `(min-width:…)` media syntax, and `[data-astro-cid]` selectors on `.page`. `blocks()` correctly yields rules inside `@media`. `verify-built-css.mjs` now scans every page's inline `<style>`, which closes the "small pages inline their CSS" gap CLAUDE.md warns about.
- TDD: `tests/layout.test.ts` loads `tests/unit_test/layout_rules.json` (19 cases and the style-block case). Each rule has a failing and a passing case. The phase log records RED then GREEN.
- DRY and layers: no duplicated cap logic. The removed `max-width` lines in components are covered by the one `main p` rule. The lib is pure and the script is thin.
- Docs: CLAUDE.md is updated for the layout rules and the margin rule. Remaining `w-page` and `46rem` mentions are in history (`doc/decisions.md`), the fixture and the lib messages. No owner guide exists for this site, so nothing to update.
- Parked findings: the spec's Codex doc F1 was fixed. No task-ledger minors apply (not a larger build).
