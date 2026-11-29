# 003 — Use the full screen width: plan

- **Status:** Draft
- **Spec:** `spec.md` (approved on 2026-11-29)

> Reads in about 8 minutes. There is no plan stop: building starts once Claude's plan review passes.
> Written in plain English for you; the task blocks carry the detail for the builder.

## Summary

1. The tasks:
   - **Task 1 — a layout check.** A small checker that reads the site's built styles and fails when
     a page width cap comes back, the side margin is missing, paragraphs lose their reading width,
     or a card column is too wide for a 320 px phone. Tested on its own with sample styles.
   - **Task 2 — margins instead of caps.** The checker joins `npm run verify:css` (it fails on
     today's site, as it should), then the 68rem and 46rem caps go, the 16 / 24 / 32 px margin comes
     in, paragraphs keep their 38rem reading width from one rule, and the "What I do" cards may
     shrink on a 320 px phone (#46). Screenshots at 320, 1440 and 2560 px, light and dark.
2. Repos touched: one, `althenlimzixuan.github.io` (this repo), on branch `docs/003-full-width`.
3. Risks and choices flagged for you:
   - **The case-study reading column keeps its own 38rem box** (`.prose`), not only its
     paragraphs, because it also holds lists, quotes and code blocks that would otherwise run the
     full width. This is what the spec's call 12 describes (one reading column); it is listed here
     because the spec's Appendix table grouped `.prose` with the paragraph rule.
   - **The thread follows the margin.** The line down the left of the landing page sits halfway
     inside the margin (8, 12 or 16 px from the edge) and its tick ends where the text starts, so
     on phones the text is 8 px from the line (spec call 7).
   - The headline rule "lines of about equal length" is already on every heading
     (`text-wrap: balance` in `global.css`); this phase only removes the caps around it.
4. What you can test at the end: the spec's 7 steps for F-011 on the local preview, at full width
   and at 320 px, plus print preview of the resume.
5. Build approach: **inline** — 2 tasks, one repo, no API change.
6. Reports: unit tests, coverage, regression, profiling and a numbered summary (below).

## Build approach

**inline** — two tasks in one repo, CSS and one checker script; no API, no data.

## Reports

- Every phase: unit tests, coverage, regression, profiling, and a numbered summary, through
  `npm run reports -- _test_reports/site/<YYYY-MM-DD-HH>-003-full-width` on the final commit.
- Load test: not asked for in the spec reply. Included: no.
- Not applicable here: the 80% coverage gate (project override in `project.yaml`, since
  2026-08-01: schema tests, `astro check`, the built-CSS check, lychee and Lighthouse instead).
  Lighthouse numbers are read from CI, not from this PC (`CLAUDE.md`: local timing is not
  trustworthy). `screens.spec.ts`: recorded skip, as in phases 001 and 002 (no Playwright set-up);
  screenshots are taken with the browser tools.

## Gate dry-runs

Run before the plan review on today's tree (`npm run build`, then a look at `dist/`).

| Gate (task) | On the current tree | On a planted bad sample |
|---|---|---|
| `npx vitest run tests/layout.test.ts` (Task 1) | Fails today: `scripts/layout-lib.mjs` does not exist yet (the RED of Task 1) | Each bad sample is a fixture case (a capped `.page`, `--w-page`, `minmax(19rem,1fr)`, no gutter, no paragraph rule); the "good" case and the three false-hit cases (`.page-x` cap, `max-width:none` in print, `minmax(9rem,1fr)`) must give no failure |
| `npm run verify:css` with the layout rules (Task 2) | 6 real hits, no false hit: `.page{max-width:var(--w-page)…}` in `dist/_astro/BaseLayout.*.css`; `--w-page` / `--w-hero` in the same file and in the inline style blocks of `how-i-build`, `resume`, `work/etp` and `work/ellovia-vault`; `minmax(19rem,1fr)` in `dist/_astro/index.*.css` (#46); no `--gutter`, no gutter steps, no `main p` reading-width rule. Not hits: `.page{max-width:none;padding:0}` (print), `minmax(9rem,1fr)`, `minmax(0,1fr)` | Today's build is the bad sample: Task 2 step 2 runs it and must see all six rule names |

## Deletes and locks

none

## Owner-run commands

none

## Review focus

Inputs no task's unit test exercises, and where each is checked:

1. **A long word or link on a 320 px phone** pushing a page sideways → Task 2's Render check reads
   `document.documentElement.scrollWidth` on every page at 320 px; it must equal 320.
2. **The printed resume** changing because the screen width rules changed → Task 2's Render check
   takes one print-preview screenshot of `/resume/` and compares it with phase 002's
   `specs/002-lfpv-in-portfolio/screens/task-1-resume-print.png`.
3. **Dark mode** → Task 2's Render check takes the 1440 px landing shot in dark too.
4. **A cap hidden in a page's own style block** (Astro inlines small pages' CSS into the HTML, which
   today holds `--w-hero` on four pages) → Task 1's `extractStyleBlocks` case, and Task 2 reads
   every `dist/**/*.html`.
5. **The ETP architecture module at 2560 px** (sticky diagram plus steps on a very wide page) →
   Task 2's Render check takes `/work/etp/` at 2560 px, scrolled to the module.

## Tasks

Steps in every task: 1 write the test; 2 run it and see it fail (RED, named tests from the output);
3 write the code; 4 run Prove it; 5 the look (Task 2); 6 commit.

### Task 1 — The layout check

- **Repo and files:** this repo. Create `scripts/layout-lib.mjs`, `tests/layout.test.ts`,
  `tests/unit_test/layout_rules.json`.
- **Test first:** `tests/layout.test.ts` with fixture `tests/unit_test/layout_rules.json`, loaded
  with `loadFixture` from `tests/helpers/loadFixture.ts` (the pattern of `tests/reports.test.ts`).
  Fixture shape:
  `{ "description": "...", "cases": [ { "name": "...", "input": { "css": "..." }, "expected": { "failures": ["rule-id", ...] } } ], "styleBlocks": { "input": { "html": "..." }, "expected": { "css": ["...", "..."] } } }`.
  The test asserts `layoutFailures(case.input.css)` equals `case.expected.failures` (sorted) for
  each case, that `cases` is not empty, and that `extractStyleBlocks(styleBlocks.input.html)`
  equals `styleBlocks.expected.css`. Cases, by name (the "good" CSS is
  `:root{--gutter:1rem}@media (min-width:40rem){:root{--gutter:1.5rem}}@media (min-width:64rem){:root{--gutter:2rem}}.page{padding-inline:var(--gutter);margin-inline:auto}main p{max-width:var(--w-prose)}`):
  1. `good build passes` → `[]`
  2. `a capped page fails` (good + `.page{max-width:68rem}`) → `["page-capped"]`
  3. `max-width none on the page passes, as print sets it` (good + `@media print{.page{max-width:none;padding:0}}`) → `[]`
  4. `another class with a cap is not the page` (good + `.page-x{max-width:10rem}`) → `[]`
  5. `the removed page token fails` (good + `:root{--w-page:68rem}`) → `["removed-token"]`
  6. `the removed hero token fails` (good + `.h{max-width:var(--w-hero)}`) → `["removed-token"]`
  7. `a page without the gutter fails` (good with `.page{padding-inline:var(--s-6)}`) → `["no-gutter"]`
  8. `a missing gutter step fails` (good without the 64rem block) → `["gutter-steps"]`
  9. `no paragraph reading width fails` (good without `main p{…}`) → `["no-paragraph-measure"]`
  10. `a 19rem grid minimum fails` (good + `.g{grid-template-columns:repeat(auto-fit,minmax(19rem,1fr))}`) → `["grid-min-too-wide"]`
  11. `a 304px grid minimum fails` (good + `minmax(304px,1fr)`) → `["grid-min-too-wide"]`
  12. `a shrinkable grid minimum passes` (good + `minmax(min(19rem,100%),1fr)`) → `[]`
  13. `a small grid minimum passes` (good + `minmax(9rem,1fr)` and `minmax(18rem,1fr)`) → `[]`
  14. `today's caps fail on every rule` (`.page{max-width:var(--w-page);padding-inline:var(--s-6)}` + `minmax(19rem,1fr)`) → all six ids.
  `styleBlocks`: an HTML string with two `<style>` blocks (one with attributes, `<style data-x>`)
  and a `<p>` between them → the two blocks' contents, in order.
  RED evidence: `npx vitest run tests/layout.test.ts` fails with `Failed to load url
  ../scripts/layout-lib.mjs` (or Vite's "Cannot find module") naming `tests/layout.test.ts`.
- **Code:** `scripts/layout-lib.mjs`, JSDoc-typed like `scripts/report-lib.mjs`:
  - `export const LAYOUT_RULES` — `{ id: message }` for the six ids: `page-capped`,
    `removed-token`, `no-gutter`, `gutter-steps`, `no-paragraph-measure`, `grid-min-too-wide`;
    each message says what is wrong and the fix in one line.
  - `export const PHONE_COLUMN_PX = 288` — 320 px phone minus two 16 px margins.
  - `export function layoutFailures(css)` → sorted unique `string[]` of ids. Reads blocks with
    `/([^{}]+)\{([^{}]*)\}/g` (nested `@media` blocks yield their inner rules). `page-capped`: a
    block whose selector list has a selector with the class `.page` as a whole word
    (`/\.page(?![\w-])/`) sets `max-width` or `max-inline-size` to anything but `none`.
    `removed-token`: `/--w-(page|hero)\b/` anywhere. `no-gutter`: no `.page` block uses
    `var(--gutter)`. `gutter-steps`: any of `--gutter:1rem`, `--gutter:1.5rem`, `--gutter:2rem`
    missing (whitespace after the colon allowed). `no-paragraph-measure`: no block whose selector
    list holds exactly `main p` sets `max-width` or `max-inline-size` to `var(--w-prose)`.
    `grid-min-too-wide`: a `minmax(` whose first argument is a bare `rem` (×16) or `px` length
    above `PHONE_COLUMN_PX`.
  - `export function extractStyleBlocks(html)` → `string[]`, the contents of each
    `<style…>…</style>`.
- **Prove it:** `npx vitest run tests/layout.test.ts` passes (all 14 cases and the style-block
  case); `npm test` passes; `npm run check` 0 errors, 0 warnings (the repo has no separate lint
  script; `astro check` is its lint and type gate).
- **Guard tests:** none.
- **Commit:** `Add a layout check for page caps, margins and phone-width grids`

### Task 2 — Side margins instead of width caps (with #46)

- **Repo and files:** this repo. Change `scripts/verify-built-css.mjs`, `src/styles/tokens.css`,
  `src/styles/global.css`, `src/components/Hero.astro`, `src/layouts/ProseLayout.astro`,
  `src/pages/resume.astro`, `src/pages/404.astro`, `src/components/ClosingCta.astro`,
  `src/components/FeaturedProject.astro`, `src/components/scrolly/Scrolly.astro`,
  `src/components/ServiceList.astro`, `CLAUDE.md` (the `verify:css` list gains one line for the
  layout rules; the Visual design paragraph says the margin is `--gutter`). Screenshots in
  `specs/003-full-width/screens/`.
- **Test first:** the layout rules from Task 1 wired into `scripts/verify-built-css.mjs`, run
  against today's build: it gathers `dist/_astro/*.css` plus `extractStyleBlocks` of every
  `dist/**/*.html` into one string, calls `layoutFailures`, and adds one failure line per id with
  its `LAYOUT_RULES` message. Fixture: `tests/unit_test/layout_rules.json` (Task 1). RED evidence:
  `npm run build && npm run verify:css` exits 1 and its output names `page-capped`,
  `removed-token`, `no-gutter`, `gutter-steps`, `no-paragraph-measure` and `grid-min-too-wide`.
- **Code:**
  - `tokens.css`: delete `--w-page` and `--w-hero`; add `--gutter: 1rem`, then
    `@media (min-width: 40rem) { :root { --gutter: 1.5rem } }` and
    `@media (min-width: 64rem) { :root { --gutter: 2rem } }` (the skill's 16 / 24 / 32 px;
    decision 13 keeps 32 px at every wider width).
  - `global.css`: `.page` drops `max-width`, keeps `margin-inline: auto`, uses
    `padding-inline: var(--gutter)`; add `main p { max-width: var(--w-prose); }`; `.prose` keeps
    its 38rem; `.thread::before` and `::after` use `inset-inline-start: calc(var(--gutter) / 2)`
    and the tick `inline-size: calc(var(--gutter) / 2)`; the print rule stays.
  - `Hero.astro`: drop both caps and the `.text` cap; the hero is a plain `.page`; the comment
    about 68rem / 72rem is replaced by one line on the shared margin; `.lede` loses its own cap.
  - `ProseLayout.astro` `.head`, `resume.astro` `.resume` (and its print comment),
    `404.astro` `.notfound`, `ClosingCta.astro` `.inner`, `FeaturedProject.astro` `.tagline`,
    `Scrolly.astro` `.step`: drop their `max-width`; paragraphs follow `main p`.
  - `ServiceList.astro`: `minmax(min(19rem, 100%), 1fr)` (#46).
- **Existing behaviour:** what the changed screens show today, and what covers it.
  - Hero: eyebrow, headline, lede, the two buttons, the drawing only from 960 px → Render check
    (repo has no render harness; same as phase 002).
  - Thread line and tick on every landing section after the hero; their entrance animation →
    `npm run verify:css` (the three animation rules) and the Render check.
  - Scrolly modules on `/` and `/work/etp/`: sticky from 960 px, every node claimed →
    `tests/scrolly.test.ts`, Render check.
  - Selected work cards, figures, links → `tests/featured.test.ts`, `tests/facts.test.ts`.
  - Header current-section marker → `tests/nav.test.ts`.
  - Printed resume → Render check (print preview).
  - Lighthouse 95+ and no broken links → CI (`quality.yml`).
- **Prove it:** `npm test` passes; `npm run check` 0 errors, 0 warnings; `npm run build` exit 0;
  `npm run verify:css` prints `ok`; `grep -rn "w-page\|w-hero" src` finds nothing.
- **Render check:** values 16 px margin at 320 px, 32 px at 1440 and 2560 px; the reading width
  38rem. Sample data: the real content (the longest headline is the hero tagline; the most cards is
  "What I do"). Screenshots with the browser tools against `npm run preview`:
  `task-2-landing-320.png`, `task-2-landing-1440.png`, `task-2-landing-1440-dark.png`,
  `task-2-landing-2560.png`, `task-2-etp-2560.png` (at the architecture module),
  `task-2-resume-1440.png`, `task-2-404-1440.png`, `task-2-resume-print.png`. At 320 px,
  `document.documentElement.scrollWidth` is 320 on `/`, `/how-i-build/`, `/resume/`, `/work/etp/`,
  `/work/ellovia-vault/` and the 404 page. Looked at before the task is done: nothing overlaps, is
  clipped or cut off; the print shot matches phase 002's.
- **Commit:** `Use side margins instead of page width caps; let service cards shrink at 320 px`

## Coverage

| Spec item | Task |
|---|---|
| Step 1 (margins at 1440 px, no empty bands) | Task 2 (code, Render check) |
| Step 2 (hero headline wide, drawing right, lede at reading width) | Task 2 |
| Step 3 ("What I do" across the width) | Task 2 |
| Step 4 (sections, closing call to action out of its box) | Task 2 |
| Step 5 (`/work/etp/`, `/resume/`, 404) | Task 2 |
| Step 6 (320 px, no sideways scroll, 16 px margin; #46) | Tasks 1 and 2 (`grid-min-too-wide`, Render check) |
| Step 7 (print preview unchanged) | Task 2 (Render check) |
| Calls 1–2 (one home for margin and reading width; caps deleted) | Tasks 1 and 2 (`removed-token`, `no-paragraph-measure`) |
| Calls 3–12 | Task 2 |
| Appendix: inline style blocks hold caps too | Tasks 1 and 2 (`extractStyleBlocks`) |
| Appendix: built CSS is checked | Tasks 1 and 2 |
