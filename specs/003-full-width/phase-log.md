## 2026-11-29 23:06 — Phase started

Pickup PF-pickup-2026-11-29-2 claimed the approved F-011 card and started phase 003.
Bundle: F-011 only (no backlog issues touch page width). Vehicle: phase.

## 2026-11-29 23:12 — Spec sent for review

Spec drafted and sent. Codex doc review: major F1 (closing CTA and 404 boxes not named) rated minor and fixed in the spec; report in reviews/codex-doc-2026-11-29-2310.md.
Spec page: https://claude.ai/artifact/1hg65mZgQcRaokQMVEbWn8, 1 question (margin on very wide screens).
Not held: the question is a margin size, with no money, key or new public content, and nothing reaches the live site before the owner passes the staging test, so the veto window applies.

## 2026-11-29 23:22 — Spec approved by the owner

Owner answered in the session: "Accept all". Question 1: A (decision 13): 32 px margin from 1024 px up. Spec approved; test script copied to doc/features.yaml. Stage planning.

## 2026-11-29 23:27 — Plan written, review started

Plan written with superpowers writing-plans: 2 tasks, inline. Gate dry-runs done on a fresh build of dev (6 real hits, no false hit). pal-review-plan dispatched, round 1.

## 2026-11-29 23:34 — Plan review round 1 fixed

pal-review-plan round 1: major (2 major, 8 minor). All fixed in the plan: paragraph-rule match accepts a merged selector list (new fixture case); every existing-behaviour item has a named shot or measured value; scoped hero padding and margin removed; new wide-cap rule; gate rows for the grep, scrollWidth and print checks; fixtures use the built (width>=) media form; fresh print baseline; file lists and values line; case-study section rules flagged in the summary. Neither major changes what gets built. Round 2 dispatched.

## 2026-11-29 23:35 — Plan approved, building

pal-review-plan round 2: minor (3). Minors applied, no re-review: fixture case 2 also expects wide-cap; scrollWidth row says the other pages are measured in Task 2; the resume section rules running full width is flagged in the summary.
Plan auto-approved (no plan stop). Stage building, inline, 2 tasks.

## 2026-11-29 23:37 — Task 1 done

- RED: `npx vitest run tests/layout.test.ts` FAIL tests/layout.test.ts: `Error: Cannot find module '../scripts/layout-lib.mjs' imported from .../tests/layout.test.ts`.
- GREEN: tests/layout.test.ts 21 passed (19 fixture cases, the has-cases guard, the style-block case), exit 0; `npm test` 201 passed, exit 0; `npm run check` 0 errors 0 warnings (1 hint, already there: deprecated z.string().url() in schemas.ts).

## 2026-11-29 23:43 — Task 2 done

- RED: layout rules wired into `scripts/verify-built-css.mjs`; `npm run build && npm run verify:css` on the unchanged CSS exited 1, naming `layout grid-min-too-wide`, `layout gutter-steps`, `layout no-gutter`, `layout no-paragraph-measure`, `layout page-capped`, `layout removed-token`.
- Before evidence from that build: `task-2-resume-print-before.png`; at a 320 px window `/` had scrollWidth 328 against clientWidth 305 (the headless window keeps a 15 px scrollbar, so the check compares scrollWidth with clientWidth, not with 320); every other page fit.
- GREEN: `grep -rn "w-page\|w-hero" src` no match (exit 1); `npm test` 201 passed, exit 0; `npm run check` 0 errors, 0 warnings; `npm run build` exit 0; `npm run verify:css` ok (2 stylesheets and 6 pages checked). Built CSS: `main p,.prose{max-width:var(--w-prose)}` (merged, as the plan review predicted), `--gutter` 1rem / 1.5rem / 2rem.
- Render check (local preview, browser tools): at 320 px scrollWidth equals clientWidth on all 6 pages, margin 16 px. Thread rule and tick at 8 / 12 / 16 px for 400 / 700 / 1100 px, heading at 16 / 24 / 32 px, so the tick ends where the heading starts. `.motif` none at 959 px, block at 960 px. At 1440 px: header content ends 32 px from the right of the viewport, h1 at 32 px, lede 608 px wide, 4 service columns. At 2560 px: h1 at 32 px, no sideways scroll. Print preview of /resume/ pixel-identical to the before shot (no difference box). Landing shots retaken with reduced motion so scroll-driven heading wipes show at rest.
- Two calls made during the build, both for spec step 5 (the title and module line up on one margin): a `.page` nested in another adds no second margin (the ETP architecture module had a double margin before this phase: 24 px, it would have been 32 px); the case-study eyebrow label opts out of the paragraph reading width (`max-width: none`), since at 38rem its role line wrapped "— present" onto a line of its own. After both: on /work/etp/ at 2560 px the title, module heading and body all start at 32 px, eyebrow on one line.
- CLAUDE.md: the layout rules under verify:css, and the margin rule under Visual design.

## 2026-11-29 23:43 — Code PR opened

Code PR #51 opened (docs/003-full-width into dev). merge-check clean. CI running.

## 2026-11-29 23:47 — CI green, review stage

CI green on PR #51 (quality 3m34s, check 25s; quality run 46280035652). Stage code-review.
