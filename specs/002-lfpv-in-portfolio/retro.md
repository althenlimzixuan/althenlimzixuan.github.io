---
expected:
  - {line: "A prospect sees Vault beside ETP under Selected work, opens it, and reads what Vault is, the four decisions, and its honest limits, every fact from Vault's own docs as of 29 Nov 2026", source: "summary 3", result: met, evidence: "doc/features.yaml F-013 passed on the owner's staging test (2026-11-29, 'pass all'); tests/facts.test.ts 180 of 180 passed [_test_reports/site/2026-11-29-22-002-lfpv-in-portfolio]; spec Appendix A sources every claim"}
  - {line: "Open / and scroll to Selected work: ETP card, then a smaller Vault card", source: "F-013 step 1", result: met, evidence: "features.yaml F-013 result step 1 pass; screens/task-2-landing-desktop.png"}
  - {line: "Vault card link opens /work/ellovia-vault/, title and tab read Ellovia Vault", source: "F-013 step 2", result: met, evidence: "features.yaml F-013 result step 2 pass; phase-log smoke check on the live site"}
  - {line: "Facts and stack list (API, Android app; 14 phases; PostgreSQL, libsodium; no Django)", source: "F-013 step 3", result: met, evidence: "features.yaml F-013 result step 3 pass; tests/facts.test.ts"}
  - {line: "No live-demo or store link", source: "F-013 step 4", result: met, evidence: "features.yaml F-013 result step 4 pass"}
  - {line: "What I built names the keyboard fix (#37)", source: "F-013 step 5", result: met, evidence: "features.yaml F-013 result step 5 pass; #37 closed"}
  - {line: "Four decisions read as specified, with the server-takeover caveat", source: "F-013 step 6", result: met, evidence: "features.yaml F-013 result step 6 pass; Codex doc review wording fix in reviews/codex-doc-2026-11-29-2148.md"}
  - {line: "Honest limitations list, naming no one", source: "F-013 step 7", result: met, evidence: "features.yaml F-013 result step 7 pass"}
  - {line: "No 'Family Password' on the Vault page", source: "F-013 step 8", result: met, evidence: "features.yaml F-013 result step 8 pass; planted-sample test in phase-log Task 1; live smoke check"}
  - {line: "Resume lists Vault under ETP with a case-study link", source: "F-013 step 9", result: met, evidence: "features.yaml F-013 result step 9 pass; screens/task-1-resume-400.png"}
  - {line: "/work/etp/ unchanged, walkthrough included", source: "F-013 step 10", result: met, evidence: "features.yaml F-013 result step 10 pass; regression in the phase report"}
---
# Phase 002 — Ellovia Vault on the portfolio: retro

Short. Each idea under Ideas is filed as a harness capture; the good points stay here.

## Expected vs got

(11 met, 0 partly met, 0 missed.) Summary 3 and all 10 steps of F-013 passed on the staging test.

## Went well

1. Every claim on the page traces to Vault's own docs: spec Appendix A, a facts test with 47 RED phrases first, and a planted-sample check that "Family Password" is barred. The owner passed all 10 steps with no fix-now.
2. The spec stop was clean: Codex doc review found one wording issue (absolute security claims), fixed before the owner saw it; the owner answered "Accept and proceed" in under 3 minutes.
3. Review findings were all minor and fixed in rounds 1 and 2 (nav "Work" state with a pinned test, grammar, test gaps). Dismissals each had a stated reason.
4. A pre-existing bug found by review (320 px overflow in the services cards) was filed as backlog issue #46 and not folded into this phase.

## Went badly

1. The card (#37) could not run alone: the site had no Vault content, so it had to be bundled with F-013. Per the session notes, `pal-work extend` first failed with "project PF has no work view" (it wanted the lowercase key `pf`, with the phase pushed first), then said the feature was already the lead. The log only records "Extend was not needed" [phase-log 21:49]; the failures are from the session, not the log. Cost: a short detour at the start.
2. Codex uiux raised a new, unrelated, pre-existing finding on runs 2 and 3 (ETP walkthrough placeholder, parked in `doc/later.md`; 320 px services overflow, filed as #46). That stretched the work to the 3-round fix limit with no open finding in this phase's code [phase-log 22:26]. Cost: round 3 and its re-checks of tests and UI reviewers.
3. The owner raised auto-promote only at ship (decision 12), after two sign-off/ship gates that each waited 4 to 5 minutes and changed nothing.
4. `screens.spec.ts` is again a recorded skip (no Playwright set-up, as in phase 001); screenshots were taken by hand.

## Owner stops

| Stop | Kind | Waited | Could have been a decision under Company mode? |
|---|---|---|---|
| Spec | spec-review | 0.05 h (2 min 44 s) | no: new public content about a family product, held on purpose |
| Sign-off PR #47 | signoff | 0.08 h (4 min 31 s) | no: the owner's gate on dev to staging |
| Staging test | staging-test | 0.07 h (3 min 57 s) | no: the owner's own test |
| Promotion PR #48 | signoff | 0.09 h (5 min 25 s) | no: production gate on main (now removed by decision 12) |

(4 stops, 0 could have been decisions, about 0.3 hours waiting.)

## Ideas

1. `pal-work extend` should accept either key case and say what to fix on "no work view" (filed: 01M8KWG1K1B6T61MZZ595Y5WC5).
2. A pickup whose card cannot stand alone should say so at claim time and name the card to bundle (filed: 01M8KWG1M7AJDN1V7CA0E6Q5Q3).
3. Codex reviews should list pre-existing issues apart, and they should not count as a fix round (filed: 01M8KWG1NAB50MVJ9XF7GW5053).
4. Offer auto-promote when gates have passed unchanged twice in a row (filed: 01M8KWG1PDTPV036N4CCMS8VCA).
