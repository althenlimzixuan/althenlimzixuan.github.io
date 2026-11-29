# review-code: 003-full-width (round 2, commit 1827fdd)

Verdict: minor (0 critical, 0 major, 1 minor). Both round-1 findings are fixed.

1. [minor] The print strip only handles `@media print { … }` with at most one level of nesting and no extra conditions, so `@media print and (…)` or `@media (print)` is not stripped. A print-only copy of a screen rule written that way would still satisfy it. The base `--gutter:1rem` check is also a bare match, so it can be met by a value inside a media block. Neither occurs in this site's build, and each fails safe or needs an unlikely edit. - scripts/layout-lib.mjs:`screenOnly`, `layoutFailures` (`/--gutter\s*:\s*1rem/`) - Fix: optional; match `@media[^{]*\bprint\b` and require the 1rem step on `:root` outside any media block.

Round-1 findings:
- Finding 1 (gutter breakpoints): fixed. `gutterStepAt` requires `--gutter` 1.5rem on `:root` inside a `min-width:40rem` or `width>=40rem` block, and 2rem inside the 64rem block, in either form. The fixture case "a gutter step at the wrong breakpoint fails" covers it.
- Finding 2 (wide-cap): fixed. `withinReadingWidth` allows only `none`, `%`, `var(--w-prose)` and rem or px up to 608 px. ch, em, `min()` and other custom properties now fail, each with a fixture case. The site's built CSS only uses `max-width:100%`, `max-inline-size:20rem`, `none` and `var(--w-prose)` (grep of `src`), so no false failure is expected.
- Half-applied fix: "a paragraph width only in print fails" and "a gutter only in print fails" show the print-only copy no longer passes, because `no-gutter`, `gutter-steps` and `no-paragraph-measure` read the screen-only CSS. The cap rules still read the full CSS, which is the safe direction.
- Message coverage: the new test requires every expected failure id to have a `LAYOUT_RULES` message.
- `verify-built-css.mjs`: it now fails on zero pages and runs the animation checks on inline `<style>` blocks too. The pooled layout CSS is the same set.
- Evidence: `npx vitest run tests/layout.test.ts` gave 29 passed.
