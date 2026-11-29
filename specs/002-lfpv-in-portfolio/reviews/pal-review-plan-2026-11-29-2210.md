# review-plan: 002-lfpv-in-portfolio (round 2)

Verdict: **minor** (one minor note). 0 critical, 0 major. Review ends; no further round needed.

## Round-1 findings

1. [major] Existing behaviour items with no test: **fixed.** Task 2's `landing_selected_work.json` now pins `` href={`/work/${id}/`} ``, `class="tagline"` and `<FeaturedProject class="thread" />` in `index.astro`. Grep on the current tree: all three are there (`FeaturedProject.astro:28, 29, 50`; `index.astro:18`), so they pass before the edit as the guard needs. The "first seven" count in Guard tests matches the list.
2. [minor] Tie order: **fixed.** `splitFeatured` sorts by `order` then `id`; the fixture case and Review focus 3 now say so.
3. [minor] Django wording: **fixed.** `absent` holds the bare `Django`, the body names no admin, and the summary and Global constraints agree.
4. [minor] Security wording: **fixed.** One long `present` sentence joins the claim to its taken-over-server limit (the spec says the same at spec.md:60). Decision 3's heading is now "recovery without the operator".
5. [minor] "Offline is read-only": **fixed.** The clause is gone, and `read-only` is in the `absent` list.
6. [minor] Values from data: **fixed.** The line names the source and type of the id, title, tagline and State values.
7. [minor] Step references: **fixed.** A numbered 1 to 6 step line was added, and the gate table and "Look (step 5)" labels match it.
8. [minor] Fixture shape and folder: **fixed.** Each case has a `kind` (`split` or `metric`), the `src/lib/` choice is explained, and `loadFixture` is named.
9. [minor] `released` substring: **fixed.** Global constraints say "unreleased" is barred too.

## New findings from the changed text

1. [minor] The spec's Decision 3 is named "without a back door" (spec.md:58), and the plan's heading now reads "recovery without the operator". The test only requires `## Decision 3`, and the plan records the reason in Review rounds, so the build is unaffected. - Review rounds - Fix: none needed. Mention it in the PR body so the owner sees the wording change.

## Checks run

- Re-ran the Grep for each new guard phrase (above). No false hit, and the absent-sort phrase is unchanged from round 1.
- Read the changed Task 2 text for file lists and commands: `tests/featured.test.ts`, both fixtures and `facts.test.ts` are listed; nothing missing.
