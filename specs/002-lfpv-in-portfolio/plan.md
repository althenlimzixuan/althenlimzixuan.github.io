# 002 — Ellovia Vault on the portfolio: plan

- **Status:** Draft
- **Spec:** `spec.md` (approved on 2026-11-29)

> Reads in about 6 minutes. There is no plan stop: building starts once Claude's plan review passes.
> Written in plain English for you. Written with the superpowers writing-plans skill, in the
> harness's plan format.

## Summary

1. Two tasks:
   - **Task 1:** write the Ellovia Vault case study (`/work/ellovia-vault/`), add it to the resume's
     Selected work and to the pages Lighthouse scores, and check every fact on it with a test.
   - **Task 2:** show Vault on the landing page as a smaller card under the ETP card.
2. One repo: `althenlimzixuan.github.io` (single-repo project; everything on
   `docs/002-lfpv-in-portfolio`).
3. Risks and choices for you:
   - The case study's wording is written in the build, inside fixed limits: the section headings,
     the card's facts and the phrases the test requires are fixed here; every sentence must trace to
     a row of the spec's Appendix A, and the phrases in the test's "must not appear" list (the
     product's first name, a store or website link, "released", Django) are checked.
   - The landing page's "pick the lead project" rule moves out of the card into a small helper with
     its own tests, so the second card and the ETP card read the same rule.
4. What you can test at the end: the 10 steps of F-013's test script, on the local preview from
   `staging`.
5. Build approach: **inline**.
6. Reports: unit tests, regression and profiling, plus a numbered summary (as phase 001).

## Build approach

**inline**: 2 tasks, one repo, no API change.

## Reports

- Every phase: unit tests (`unit_test.html`), regression (`regression.html`: tests, `astro check`,
  build and the built-CSS check, each with its exit code), profiling (`profiling.html`: build time
  and the size of each built page) and `summary.md`, all from `npm run reports`.
- Coverage: n/a. The project's recorded exception to the 80% gate (`project.yaml`
  `harness.overrides`).
- Lighthouse speed check: read from CI's Lighthouse step (three runs per page). Local Lighthouse
  timing on this PC is not trustworthy (`CLAUDE.md`), so the paired local speed check is a recorded
  skip and CI's scores are compared with the last `dev` run. The new page joins CI's list in Task 1.
- Load test: no (not asked for in the spec reply).

## Gate dry-runs

| Gate (task) | On the current tree | On a planted bad sample |
|---|---|---|
| `tests/facts.test.ts`, the `absent` phrases of `vault_facts.json` (Task 1) | Checked with Grep before the review: no `absent` phrase is in `src/pages/resume.astro` today, and `ellovia-vault.mdx` does not exist yet, so there is no false hit | The planted sample is Task 1 Step 2's run: the missing `.mdx` makes every phrase for it fail; and during the build, one `absent` phrase (`Family Password Vault`) is typed into the new `.mdx`, the test fails naming it, and the line is removed |
| `tests/facts.test.ts`, `landing_selected_work.json` (Task 2) | Its `absent` phrase (the inline sort in `FeaturedProject.astro`) is in today's file, a real hit: it is the logic Task 2 moves out | Today's file is the bad sample: Step 2's failing run, before the edit |

## Deletes and locks

none

## Owner-run commands

none

## Global constraints

- Name: "Ellovia Vault" everywhere. The phrases `Family Password` and `Lim Family` appear nowhere in
  the new or changed files (spec, Calls I made 2).
- No link to anything Vault-related: `liveUrl: null`, `livePubliclyBrowsable: false`; no store,
  website, repo or demo URL (Calls I made 3).
- Every sentence traces to a row of the spec's Appendix A; nothing in Appendix B appears (Calls I
  made 1 and 10).
- Security claims name what enforces them (encryption on the phone) and sit beside their limit (a
  server that is itself taken over) (Calls I made 5).
- The keyboard fix (#37) is "built", never "released" (Calls I made 6).
- Prose: no `font-style: italic`, no new fonts, no new script; arrows only in mono contexts
  (`CLAUDE.md`, Typography).

## Review focus

1. **A phone-width landing page.** The compact Vault card must wrap inside the 400 px screen with
   no sideways scroll. Task 2 Step 5 looks at it at 400 px and at desktop width.
2. **A featured project with no "State" figure.** The compact card must leave the state line out,
   not print an empty one. Task 2's fixture case `metricValue returns null when the label is missing`.
3. **Two projects with the same order.** The lead must still be one project, chosen the same way
   every build. Task 2's fixture case `ties on order keep collection order`.
4. **Printing the resume.** The new Selected work entry must print like ETP's (no screen-only
   class). Task 1 Step 4 checks the print preview once.
5. **The "never released" wording drifting in later.** Task 1's `absent` list holds `released` for
   the Vault case study, so a later edit cannot add it unnoticed.

---

## Tasks

### Task 1 — The Ellovia Vault case study and its resume entry

- **Repo and files:** `althenlimzixuan.github.io`. Create `src/content/projects/ellovia-vault.mdx`,
  `tests/unit_test/vault_facts.json`. Change `tests/facts.test.ts` (run every facts fixture, not
  only ETP's), `src/pages/resume.astro` (Selected work), `.lighthouserc.json` (add
  `http://localhost/work/ellovia-vault/`).
- **Test first:** `tests/facts.test.ts` with fixture `tests/unit_test/vault_facts.json`, same shape
  as `etp_facts.json` (`{description, input: {}, expected: {present: [{file, text}], absent: [{file, text}]}}`).
  `facts.test.ts` loops over `['tests/unit_test/etp_facts.json', 'tests/unit_test/vault_facts.json']`,
  one `describe(fixture.description)` each, with the existing `flattened()` match. RED evidence: the
  failing test names from `npx vitest run tests/facts.test.ts`, which name `ellovia-vault.mdx` and
  `resume.astro` phrases.
  - `present` in `src/content/projects/ellovia-vault.mdx`: `title: Ellovia Vault`,
    `role: Solo — product, API, mobile, infrastructure`, `period: 2026 — present`,
    `liveUrl: null`, `livePubliclyBrowsable: false`, `featured: true`, `order: 2`,
    `value: API, Android app`, `value: "14"`, `value: On the device`, `value: Internal testing`,
    `- PostgreSQL`, `- Cloud SQL`, `- libsodium`, `- Terraform`, `- Expo`, `## The problem`,
    `## What I built`, `## Decision 1`, `## Decision 2`, `## Decision 3`, `## Decision 4`,
    `## Honest limitations`, `encrypted on the phone`, `names included`, `taken over`,
    `no master password`, `72-hour`, `stays above the keyboard`, `Notify`, `Android only`,
    `independent security review`, `trusted contacts`, `redesign is under way`,
    `small group of family testers`, `not public yet`.
  - `present` in `src/pages/resume.astro`: `<h3>Ellovia Vault</h3>`, `href="/work/ellovia-vault/"`,
    `href="/work/etp/"`. In `.lighthouserc.json`: `http://localhost/work/ellovia-vault/`.
  - `absent` in `ellovia-vault.mdx`: `Family Password`, `Lim Family`, `- Django`,
    `play.google.com`, `ellovia-vault.com`, `github.com`, `released`, `US$`. In `resume.astro`:
    `Family Password`, `Lim Family`.
- **Code:**
  - The `.mdx` front matter: tagline `A shared, encrypted place for a family's logins, run by the
    family together.`; stack in this order: Go, Gin, Wire, GORM, PostgreSQL, Cloud SQL, Redis,
    React Native, Expo, TypeScript, libsodium, Terraform, Cloud Run; status `active`; metrics in
    this order: Surfaces shipped `API, Android app`, Delivery phases `"14"`, Encryption
    `On the device`, State `Internal testing`.
  - The body, in ETP's shape: `## The problem` (parents on paper, or phoning a child);
    `## What I built` (the API and the Android app; one short paragraph naming what shipped:
    passkey sign-in, shared vaults with roles, offline reading, approving a new phone from the old
    one, over-the-air updates, Notify a member, and that on a small phone the field you type in
    and its button stays above the keyboard, framed for parents not confident with tech; the
    Django admin chosen but not hosted); `## Decision 1 — the server holds only ciphertext`;
    `## Decision 2 — no master password`; `## Decision 3 — recovery without a back door`;
    `## Decision 4 — built for the helper on the call`; `## What it looks like` with the same
    `<div class="note">` as ETP (no public demo: internal testing on Google Play with a small group
    of family testers, not public yet); `## Honest limitations` (Android only; not public yet; no
    independent security review of the encryption yet; does not hold against a server that is
    itself taken over and hands out fake keys; recovery through trusted contacts not built; offline
    is read-only; a redesign is under way, so the screens will change).
  - `resume.astro`: a second entry under ETP's, `<h3>Ellovia Vault</h3>`, one `.prose` paragraph
    (family password manager; sole engineer across the API, the Android app and the
    infrastructure; encrypted on the phone so the server holds only ciphertext; passkeys, no master
    password; 14 delivery phases; internal testing), then `<p><a href="/work/ellovia-vault/">Read
    the case study →</a></p>`.
  - `.lighthouserc.json`: the new URL after `http://localhost/work/etp/`.
- **Prove it:** `npx vitest run tests/facts.test.ts` passes; `npm test` passes; `npm run check`
  exits 0; `npm run build` exits 0 and writes `dist/work/ellovia-vault/index.html`;
  `npm run verify:css` exits 0. The project has no lint script; `astro check` is its lint
  (as phase 001).
- **Step 4 look:** `npm run preview`, open `/work/ellovia-vault/` and `/resume/` once at desktop and
  400 px width, and the resume's print preview once: nothing clipped, the new entry prints.
- **Commit:** `Add the Ellovia Vault case study and its resume entry`

### Task 2 — Vault on the landing page, under the ETP card

- **Repo and files:** `althenlimzixuan.github.io`. Create `src/lib/featured.ts`,
  `tests/featured.test.ts`, `tests/unit_test/featured_split.json`,
  `tests/unit_test/landing_selected_work.json`. Change `src/components/FeaturedProject.astro`,
  `tests/facts.test.ts` (add the new fixture to its list), `CLAUDE.md` (Content model row for
  `projects`: "landing feature" becomes "landing: the lead card and a compact card per other
  featured project").
- **Test first:**
  - `tests/featured.test.ts` with fixture `tests/unit_test/featured_split.json`: a list of cases
    `{description, input: {entries: [{id, data: {featured, order, metrics}}]}, expected}`, run with
    `it.each`. Cases: `the lead is the featured entry with the lowest order` (etp order 1, vault
    order 2 → lead `etp`, others `[vault]`); `entries not featured are left out`; `others are sorted
    by order`; `ties on order keep collection order`; `no featured entry throws` (expected message:
    `No featured project found. At least one entry in src/content/projects must set featured: true.`);
    `metricValue finds a metric by its label` (`State` → `Internal testing`); `metricValue returns
    null when the label is missing`.
  - `tests/unit_test/landing_selected_work.json`, run by `facts.test.ts`, guards what the landing
    card shows today and adds the new part. `present` in `src/components/FeaturedProject.astro`:
    `id="work-heading">Selected work`, `class="metrics"`, `class="role"`, `class="stack"`,
    `Read the case study →`, `splitFeatured(`, `metricValue(`, `class="others"`. `absent`:
    `.sort((a, b) => a.data.order - b.data.order)[0]`.
  - RED evidence: the failing test names from `npx vitest run tests/featured.test.ts tests/facts.test.ts`
    (the module is missing; the `splitFeatured(`, `metricValue(`, `class="others"` and absent-sort
    phrases fail).
- **Guard tests:** the first five `present` phrases of `landing_selected_work.json` pass on today's
  file: they pin the ETP card's heading, figures, role line, stack and link. Mutation run: delete
  `class="stack"` from the card, see that test fail, restore.
- **Code:**
  - `src/lib/featured.ts`: `splitFeatured<T extends {data: {featured: boolean; order: number}}>(entries: T[]): {lead: T; others: T[]}`
    (filter featured, stable sort by `order`, first is the lead; throws the message above when
    none); `metricValue(metrics: {label: string; value: string}[], label: string): string | null`.
    No Astro import, so Vitest can load it.
  - `FeaturedProject.astro`: get the lead and others from `splitFeatured(await getCollection('projects'))`;
    the ETP card unchanged; after it, when `others` is not empty, a `<ul class="others">` with one
    `<li>` per project: `h3` with the title linked to `/work/<id>/`, the tagline, the State value
    in the mono label style when `metricValue` returns one, and `Read the case study →`. Styles from
    the existing tokens; the compact card has the same border and radius as the lead card and less
    padding; no metrics grid, no stack chips.
- **Existing behaviour:** the Selected work heading, the ETP card's linked title, tagline, metrics
  grid, role and period line, stack chips and "Read the case study →" link
  (`landing_selected_work.json`, present 1 to 5); the build error when no project is featured
  (`featured.test.ts`, `no featured entry throws`); the card's place on `/` and its `.thread`
  (unchanged `index.astro`).
- **Prove it:** `npx vitest run tests/featured.test.ts tests/facts.test.ts` passes; `npm test`
  passes; `npm run check` exits 0; `npm run build` exits 0; `npm run verify:css` exits 0.
- **Step 5 look:** `npm run preview`, open `/` once at desktop and 400 px width: the Vault card sits
  under the ETP card, wraps with no sideways scroll, and its link opens `/work/ellovia-vault/`.
- **Commit:** `Show Ellovia Vault under the ETP card on the landing page`

## Coverage

| Spec item | Task |
|---|---|
| Step 1 (landing card) | Task 2 |
| Steps 2 to 8 (the case study: title, facts, no link, What I built with #37, decisions, limitations, no first name) | Task 1 |
| Step 9 (resume entry) | Task 1 |
| Step 10 (ETP unchanged) | Task 1 keeps `etp_facts.json` running; Task 2's guard phrases |
| Calls I made 1 to 12, Appendix A to C | Task 1 (facts and wording limits), Task 2 (landing card) |
| Question answers 1 A, 2 A, 3 A | Task 2; Task 1 (`small group of family testers`, `redesign is under way`) |
