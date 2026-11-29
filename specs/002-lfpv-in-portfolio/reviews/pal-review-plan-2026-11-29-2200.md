# review-plan: 002-lfpv-in-portfolio

Verdict: **major** (round 1). 1 major, 8 minor, 0 critical. Re-run after the fixes.

## Earlier majors

Source: `specs/001-etp-proof-pass/reviews/pal-review-plan-2026-11-28-1818.md` (2 majors) and the round-2 report (`...-1823.md`). No owner reviews exist. The harness list follows.

| Source | Risk | Applies? | Covered by |
|---|---|---|---|
| Phase 001 plan finding 1 | Re-laid-out figure with no Existing behaviour list and a test per item | Applies to Task 2 (restyles the landing card area) | Task 2 has the list, but two items have no test: finding 1 |
| Phase 001 plan finding 2 | Delete step with no row in Deletes and locks | No. Neither task deletes anything (Deletes and locks: none) | n/a |
| harness list 1, 2, 3, 4 | Elevated code, child env, secret handoff, absolute security wording | 1 to 3 no (static site). 4 applies to the case study's security prose | Global constraints name the enforcement; see finding 4 |
| harness list 5 | Appendix behaviour with no task | Applies. Every Appendix A row maps to Task 1 or 2 except the "offline is read-only" detail | finding 5 |
| harness list 6, 7, 8 | Delete helper, callbacks under lock | No | n/a |
| harness list 9, 10 | Mobile version bump, native dependency | No (web site) | n/a |
| harness list 11 | Text built from data with no source and type | Applies to Task 2's card (title, tagline, State, link) | finding 6 |

## Findings

1. [major] Task 2's **Existing behaviour** list names items with no test. It lists "linked title" and "tagline", and says they are covered by `landing_selected_work.json` present 1 to 5. Those five phrases are the heading `id="work-heading">Selected work`, `class="metrics"`, `class="role"`, `class="stack"` and `Read the case study →`. None pins the linked title (`<h3><a href={`/work/${id}/`}>`) or `class="tagline"`. The last item, "the card's place on `/` and its `.thread` (unchanged `index.astro`)", also has no test; it only says the file is unchanged. - Task 2, Existing behaviour and Guard tests (check 15; phase 001 finding 1) - Fix: add `present` phrases `class="tagline"` and `href={`/work/${id}/`}` (both are in today's file, so they pass before the edit and join the guard mutation run), and add a phrase `<FeaturedProject class="thread" />` in `src/pages/index.astro` (it is at line 18 today).

2. [minor] `ties on order keep collection order` does not give the "chosen the same way every build" that Review focus 3 promises. The order `getCollection` returns for a glob loader is not something the plan fixes, so two projects with equal `order` could swap between builds. - Task 2, `splitFeatured`, Review focus 3 - Fix: break ties by `id` (then the fixture case is `ties on order are broken by id`), or drop the claim from Review focus.

3. [minor] The Django wording conflicts across the plan. Summary risk 3 and the spec's Appendix C say "Django" is on the must-not-appear list. The `absent` list holds only `- Django` (the stack item), while Task 1's "What I built" paragraph is told to name "the Django admin chosen but not hosted". Spec Calls 7 says "Admin is not claimed: it was chosen but never hosted", and test step 3 only requires Django absent from the stack. - Task 1 Test first (`absent`) and Code (body), Summary risk 3 - Fix: pick one. Either drop the Django clause from the paragraph and make `absent` the bare `Django`, or keep the clause and change the summary and Appendix C wording to "not in the stack list". The first reads closer to the spec.

4. [minor] The security wording is enforced only loosely. Global constraints say each security claim "sits beside their limit". The test checks `encrypted on the phone`, `names included` and `taken over` each anywhere in the file, so the limit could sit in "Honest limitations" only, which does not meet spec test step 6 ("the same section says this does not hold against a server that is itself taken over"). Decision 3's heading ("without a back door") is also absolute wording with no limit named. - Task 1 Test first (`present`), Code (body) (check 11) - Fix: use one longer `present` phrase that spans the claim and its limit in the Decision 1 text (as the ETP fixture does with a full sentence), and say in the body what bounds the Decision 3 claim (the 72-hour hold, ADR 0013).

5. [minor] One claim has no Appendix source. Task 1 limitations list "offline is read-only". Appendix A has "Offline reading ... shipped" (F-020) and no read-only row. Global constraints say every sentence traces to an Appendix A row. - Task 1 Code (Honest limitations) (check 1, harness list 5) - Fix: drop the clause, or have the build check the claim in the Vault docs and add the row to the spec Appendix first.

6. [minor] Task 2 builds card text from data with no **Values from data:** line. The values are the link (`/work/<id>/`), the title, the tagline and the State figure. - Task 2, Code (check 21; harness list 11) - Fix: add the line: `id` (collection entry id, string slug, e.g. `ellovia-vault`), `data.title` and `data.tagline` (`src/content/schemas.ts` `projectSchema`, non-empty strings), State value (`data.metrics[]` where `label === 'State'`, `value` string, or `null` when missing). The sources exist; I checked `schemas.ts`.

7. [minor] The plan's step references do not match its structure. The Gate dry-runs table cites "Task 1 Step 2's run" and "Task 2 Step 2's failing run"; the tasks cite "Step 4 look" and "Step 5 look". The tasks have no numbered steps. A builder cannot tell where the RED run falls. - Gate dry-runs, Task 1, Task 2 (check 14) - Fix: number the steps (1 fixture and test, 2 RED run, 3 code, 4 prove, 5 look, 6 commit) or reword the references to the headings.

8. [minor] Task 2 `featured_split.json` fixture shape covers only `splitFeatured` (`input: {entries}`). Two of its cases test `metricValue`, which takes `metrics` and a `label`, and one expects a thrown message. The plan does not say how `it.each` tells them apart. Also `src/lib/` is a new folder, while neighbours are `src/data/` and `src/content/schemas.ts` (a pure module Vitest loads). - Task 2 Test first, Repo and files (check 19) - Fix: give `metricValue` its own fixture (`tests/unit_test/metric_value.json`) or add a `kind` field per case; and say why `src/lib/` rather than `src/data/` (or use `src/data/featured.ts`). Add `tests/helpers/loadFixture.ts` use to the file list's text.

9. [minor] The `absent` phrase `released` can false-hit on honest wording such as "unreleased" or "pre-released" (substring match). The plan's own limitation text ("not public yet") does not trigger it today; no mdx exists to check yet. - Task 1 Test first (`absent`) - Fix: note in the plan that "unreleased" is also barred, so the builder words around it (or use `' released'` with the leading space).

## Checks run, no further finding

- **Coverage (1):** spec steps 1 to 10, Calls 1 to 12, questions 1 to 3 (A each) and Appendix A to C all map to Task 1 or 2 (Coverage table). Step 10 relies on the ETP fixture still running plus Task 2's guard phrases; ETP's `.mdx` is not edited. Step 2's tab title: `ProseLayout` passes `title` straight into `<title>` (`BaseLayout.astro:22`), so `title: Ellovia Vault` gives the tab; covered by the `present` phrase.
- **Code patterns (2):** TDD order is right (fixture and failing test, RED run, then code). The lead-selection logic moves to a pure helper (clean layers, DRY, one rule for both cards). No duplicated logic.
- **Contract (3), trust handoffs (6), trust boundaries (10), session-0 (12), data sources and QA seeds (13, spec says "none"), mobile (18), other OS (20):** not applicable (static site, no API, no secrets).
- **Size (4):** two small tasks in one repo; fits one day.
- **Test file and fixture (5):** both tasks name test file, fixture, commands and commit. Fixtures sit in `tests/unit_test/` like `etp_facts.json`.
- **Lint (8):** no lint script exists (`package.json`); the plan says `astro check` is the lint, as phase 001. Correct.
- **Summary (9):** tasks, repo, risks, owner test, build approach with reason and reports are present; coverage is "n/a" with the recorded override.
- **Gate dry-runs (14):** I re-ran both rows with Grep. `Family Password` and `Lim Family` have 0 hits in `src/` and none in `CLAUDE.md`, so the new `absent` phrases cannot false-hit. The Task 2 absent phrase `.sort((a, b) => a.data.order - b.data.order)[0]` is on one line at `FeaturedProject.astro:12`, a real hit before the edit. The five guard phrases (`id="work-heading">Selected work`, `class="metrics"`, `class="role"`, `class="stack"`, `Read the case study →`) are in today's file. The `verify:css` and `check` gates are existing scripts, not phrase gates.
- **File lists (17):** `tests/facts.test.ts`, `resume.astro`, `.lighthouserc.json`, `FeaturedProject.astro`, `CLAUDE.md` (Content model row "landing feature" exists) are all real and listed. `src/pages/work/[...slug].astro` needs no change: it already renders any project, and the ETP-only module is behind an `entry.id === 'etp'` check.
- **Commands and paths (19):** `npm run check`, `test`, `build`, `verify:css`, `reports`, `preview` all exist in `package.json`; `.lighthouserc.json` URL list matches the plan's insertion point; `scripts/report-lib.mjs` lists pages from `dist/` rather than a fixed list, so the new page is picked up without a task. `tests/helpers/loadFixture.ts` resolves from `import.meta.url`.
- **Hard constraints:** `liveUrl: null` with `livePubliclyBrowsable: false` passes `projectSchema` (`liveUrl` is nullable); no italic, new font or script is planned; the arrow sits in a mono context (`.more`). Not a finding: the header "Work" link and Hero "See the work" still point at `/work/etp/`, and the spec does not ask to change them.
