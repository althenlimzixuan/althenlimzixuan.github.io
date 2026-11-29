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

## 2026-11-29 23:53 — Review round 1 fixed

Review round 1 (all reviewers in parallel on 04e5108):

- Codex code: none. Codex uiux: minor, F1 (narrow-screen scrolly diagram stays on step one) → parked in doc/later.md: existing progressive-enhancement design, not changed by this phase.
- pal-review-code: minor, 2 → fixed: gutter-steps now ties 1.5rem and 2rem to their 40rem and 64rem media blocks; wide-cap now fails any max width it cannot prove within 38rem (ch, em, vw, min(), calc(), other custom properties).
- pal-review-tests: minor, 4 → 1 fixed (caps in other forms, as above, with fixture cases); 2 parked in doc/later.md (verify-built-css wiring has no automated test; nested-page margin and eyebrow opt-out are guarded by render measurements only); 1 dismissed: `.page` matching `.x .page` or `.page:hover` is by design, any rule targeting the page frame counts.
- pal-review-errors: minor, 5 → fixed: wide-cap (as above); print-only rules no longer satisfy no-gutter, gutter-steps or no-paragraph-measure; verify:css exits 1 with no HTML pages and runs the three animation checks on every inline style block too; a test that every expected rule id has a message. Parked: grid-min-too-wide reads only rem and px minimums. Dismissed: pooling across pages (the positive rules live in the shared stylesheet every page loads); the `files.length === 0` exit stays (the shared stylesheet is always emitted).
- pal-review-ui: minor, 5 → 1 fixed by measurement: window 639/640 px gives 16/24 px margin, 1023/1024 px gives 24/32 px, no overflow at any; 1 parked (hero headline breaks at the hyphen at 1440 px); 3 dismissed: resume dividers full width and the 2560 px drawing distance are accepted in the spec and plan; `main p` at low specificity is by design so a label can opt out (the eyebrow does).
- RED: 7 new fixture cases failed on the old checker (`a cap in ch fails`, `a cap in em fails`, `a cap inside min() fails`, `a cap from another custom property fails`, `a gutter step at the wrong breakpoint fails`, `a paragraph width only in print fails`, `a gutter only in print fails`). Two older cases now also expect wide-cap (`var(--w-hero)`, `var(--w-page)` are wide caps).
- GREEN: tests/layout.test.ts 29 passed; `npm test` 209 passed, exit 0; `npm run check` 0 errors, 0 warnings; `npm run build` exit 0; `npm run verify:css` ok (2 stylesheets, 6 pages). Planted `animation:linear both reveal-in view()` into dist/404.html's inline styles: verify:css exit 1 naming `404.html <style> #2`; restored: ok.

## 2026-11-29 23:58 — Review done, reports made

- Round 2: pal-review-ui none; pal-review-tests none; pal-review-errors none; pal-review-code minor, 1 dismissed: the print strip misses `@media print and (...)` and deeper nesting, and the base 1rem match is a bare regex; neither form occurs in this build (the minifier emits plain `@media print`). Review done after 2 rounds.
- CI green on 4117135 (quality run 46280922800).
- Reports: `npm run reports -- _test_reports/site/2026-11-29-23-003-full-width` on 4117135 (code 1827fdd), exit 0: 209 of 209 passed; regression all exit 0; Lighthouse from CI unchanged on every page (/ 97, others 98, accessibility 100). pal-review-tests checking the reports.

## 2026-11-30 00:03 — Code PR merged, sign-off

Reports pass (pal-review-tests reports check: none). Code PR #51 merged into dev (merge guard exit 0, CI green on f1c68b3). #46 closed by the PR. Stage signoff.

## 2026-11-30 00:07 — Sign-off merged, ready for test

Sign-off PR #52 (dev to staging) merged on its own under auto-promote (merge guard exit 0). Single-repo: no component promotions; no qa_command. Stage staging-test, env local: origin/staging code equals the final code commit 1827fdd (no diff in src, scripts, public, config or packages), so the preview built from it at http://127.0.0.1:4391/ serves staging. Pre-flight: preview answers 200 on /, /work/etp/, /resume/, /how-i-build/; free memory 4.9 GiB; no API, Docker, accounts or phones in this project. F-011 not-tested; waiting for the owner.

## 2026-11-30 00:17 — Staging test passed, shipping

Owner staging test: "Pass all, this version is a good start for us to insert more fancy stuff in future". All 7 steps of F-011 passed (env local, preview of the staging code). F-011 passed. The owner's remark filed as a product note in their own words (capture 01M8M1HP7N0CEM2ZV66XHW2XJ1). Before ship: no runbook and no owner-run commands (plan); reader check: no field warning (Pal Center 0.35.0 reads harness 1.9.0; only the auto-promote notice). Stage shipping.

## 2026-11-30 00:23 — Shipped and live

Promotion PR #53 (staging to main) merged on its own under auto-promote (merge guard exit 0; merge commit 9fbd52f). Deploy to GitHub Pages run 46283622712: success. Smoke check on the live site: /, /work/etp/, /work/ellovia-vault/, /resume/, /how-i-build/ all 200; live BaseLayout CSS is the staging build (CPkh3hiK) with --gutter 1rem / 1.5rem / 2rem and `main p,.prose{max-width:var(--w-prose)}`, no --w-page or --w-hero; the service grid uses minmax(min(19rem,100%),1fr) (#46). Staging teardown: local preview stopped (its node process outlived the task stop and was stopped by its port). F-011 and #46 cards in Shipped; #46 backlog card Done (closed by #51). pal-retro dispatched.

## 2026-11-30 00:24 — Retro done, phase done

Retro written by pal-retro (retro.md); 2 ideas filed as harness captures (01M8M1XVDTV71TRH8413HSQECP, 01M8M1XVEVET3YNFN01SH334P2). Stage done; close-out PR next.
