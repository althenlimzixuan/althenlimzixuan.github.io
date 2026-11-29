# review-errors: 003-full-width (round 2, fixes in 1827fdd)

Verdict: none. Findings 1, 3, 4 and 5 are fixed. Finding 2 and the wiring test are parked, and the pooling point is dismissed with a reason I accept.

- **1 (wide-cap):** fixed. `withinReadingWidth` allows only `none`, a percentage, `var(--w-prose)` and a bare rem or px value up to 38rem. Everything else counts as a cap, so `ch`, `em`, `min()` and `calc()` now fail (scripts/layout-lib.mjs:64-79, 154-156).
- **3 (context):** fixed. `screenOnly` removes `@media print` blocks, including one level of nesting, before the `no-gutter`, `gutter-steps` and `no-paragraph-measure` checks (scripts/layout-lib.mjs:82-84, 130-143). The gutter steps are tied to `(min-width:40rem)` or `(width>=40rem)`, and likewise 64rem, for both source and minified forms. The real build uses `@media (width>=40rem){:root{--gutter:1.5rem}`, which the regex matches (`dist/_astro/BaseLayout.CPkh3hiK.css`).
- **4 (verify wiring):** fixed.
  - The script exits 1 when `dist` has no HTML pages (scripts/verify-built-css.mjs:38-42).
  - Checks 1-3 now run over `sources`, which is the shared stylesheets plus every inline `<style>` block (verify-built-css.mjs:48-60).
  - Re-run on the current `dist`: `ok (2 stylesheet(s) and 6 page(s) checked)`, exit 0. The coordinator's planted-rule exit 1 matches what the code does.
- **5 (message per id):** fixed. The new test compares the ids the fixture expects with `Object.keys(LAYOUT_RULES)` (tests/layout.test.ts:32-37).
- **Pooling:** dismissed. I accept the reason, because the positive rules live in the shared stylesheet every page loads. Cap rules (`wide-cap`, `page-capped`) fire on any block, so pooling cannot hide a cap.
- **`files.length===0` exit kept:** a build that inlines all CSS would fail loudly, not silently. Nothing to do.
- **Parked:** 2 (`em` and `ch` grid minimums, fixed column lists) and the wiring test. Both are minor and were parked with a reason.

Failure path: a missing `dist`, no stylesheets, no pages, or any layout id all exit 1 with a message. An id missing from `LAYOUT_RULES` is now caught by the test. I found no new silent-pass path.

Minor residual, no action required: `wide-cap` is now strict, so a legitimate `max-width: fit-content` or `max-width: var(--x)` added later would fail loudly. That is a safe failure direction.
