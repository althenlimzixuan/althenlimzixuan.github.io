---
expected:
  - {line: "On a wide screen the header, hero and every section reach from one side margin to the other, paragraphs keep a reading length", source: "summary 3", result: met, evidence: "staging test: owner passed all 7 steps (doc/features.yaml F-011); reviews/ round 2 all none"}
  - {line: "Open / at 1440 px or wider: header, headline and section headings start about 32 px from the left", source: "F-011 step 1", result: met, evidence: "doc/features.yaml F-011 result step 1 pass"}
  - {line: "Hero headline runs wide, drawing near the right margin, paragraph at reading length", source: "F-011 step 2", result: met, evidence: "doc/features.yaml F-011 result step 2 pass"}
  - {line: "What I do cards spread across three or more columns", source: "F-011 step 3", result: met, evidence: "doc/features.yaml F-011 result step 3 pass"}
  - {line: "Sections and closing call to action share one left margin", source: "F-011 step 4", result: met, evidence: "doc/features.yaml F-011 result step 4 pass"}
  - {line: "/work/etp/, /resume/ and /nope/ title and body line up with the landing margin", source: "F-011 step 5", result: met, evidence: "doc/features.yaml F-011 result step 5 pass"}
  - {line: "At 320 px no page scrolls sideways, margins about 16 px (#46)", source: "F-011 step 6", result: met, evidence: "doc/features.yaml F-011 result step 6 pass; #46 closed by PR #51"}
  - {line: "/resume/ print preview looks as before", source: "F-011 step 7", result: met, evidence: "doc/features.yaml F-011 result step 7 pass; phase-log Task 2 print preview pixel-identical"}
---
# Phase 003 — Use the full screen width: retro

Short. Each idea under Ideas is filed as a harness capture; the good points stay here.

## Expected vs got

(8 met, 0 partly met, 0 missed.)

## Went well

1. The checker was written test-first and wired into `verify:css` before the CSS changed: the unchanged CSS failed with six named rules, then passed (phase-log, Task 2 RED and GREEN).
2. Review caught real gaps in the checker (wrong-breakpoint gutters, caps in other units, print-only rules) and all were fixed with fixture cases; done in 2 rounds (phase-log 23:53 and 23:58).
3. Measured renders at the breakpoint edges (639/640, 1023/1024 px, 320 px, 2560 px) settled the UI review without argument.
4. The spec had one question and was answered in 10 minutes; the staging test passed all 7 steps on the first run, with no fix-now.

## Went badly

1. The plan review spent two rounds and ten findings (2 major, 8 minor) before the build; the majors were gaps in the plan's own rules, not scope changes.
2. Two build calls (nested `.page` margin, eyebrow label opting out of the paragraph width) were found only by render measurement; the parked tests finding says nothing automated guards them.
3. Local headless 320 px runs showed scrollWidth 328 against 320 because of a 15 px scrollbar; the check had to compare with clientWidth instead.

## Owner stops

| Stop | Kind | Waited | Could have been a decision under Company mode? |
|---|---|---|---|
| spec | spec-review | 0.2 h | yes: one question about a margin size, no money, key or public content |
| staging test | staging-test | 0.2 h | no: the owner's own test of the result |

(2 stops, 1 could have been a decision, 0.4 hours waiting.)

## Ideas

1. Let the plan reviewer receive the spec's test script and the repo's gate list up front, so gaps like "every existing-behaviour item needs a named shot" are caught in the plan template instead of in review round 1.
2. Add a render-measurement helper to the harness (headless browser, scrollWidth vs clientWidth, element offsets at given widths), so UI phases do not rebuild it each time.
