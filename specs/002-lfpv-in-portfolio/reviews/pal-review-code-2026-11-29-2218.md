# review-code: 002-lfpv-in-portfolio (round 2)

Verdict: minor (0 critical, 0 major, 1 minor)

Checked: commit 676cfe3 (`git show`), `src/lib/nav.ts`, `SiteHeader.astro`, `tests/nav.test.ts`, `tests/unit_test/nav_current.json`, the changed vault fixtures and mdx. `npx vitest run`: 6 files, 174 tests passed.

Round-1 findings:
- Finding 1 (grammar): fixed, "stay above the keyboard" at `src/content/projects/ellovia-vault.mdx:63`; fixture phrase updated to match (`tests/unit_test/vault_facts.json`).
- Finding 2 (run-on Decision 1): fixed, now two sentences; fixture quote matches the new text exactly (tests pass, so the flattened text matches).

New problems in the changed text:

1. [minor] The nav helper does exact-match and prefix-match on the raw pathname, so an unexpected path fails quietly. Without a trailing slash (`/work/etp`, `/work/ellovia-vault`, `/work`), `pathname === link.href` is false and `startsWith('/work/')` is false, so nothing is marked, and a bare `/work` is not marked either. The failure is only a missing underline, never a crash and never a wrong mark. It cannot occur in the shipped site: `astro.config.mjs` sets `build.format: 'directory'`, so every built page has a trailing-slash pathname, and the 404 page is not under `/work/`. Nested paths such as `/work/etp/sub/` correctly give `'true'`. No fixture case covers a missing slash, a nested path or a prefix lookalike (`/workshop/` does not match `/work/`, which is right but untested) - `src/lib/nav.ts:17-19`, `tests/unit_test/nav_current.json` - Fix: optional; add fixture cases for `/work/etp` (null, documents the contract) and a nested path, or normalise the trailing slash in `currentState`.

Confirmed fine:
- `aria-current="true"` is a valid value, and the `a[aria-current]` CSS covers both `page` and `true`. `undefined` drops the attribute.
- The Work link is `aria-current="page"` on `/work/etp/`, which is the link's own target; on the other case studies it is `true`.
- The new fixture-driven test follows the JSON-fixture rule and has an empty-fixture guard; the `has claims to check` guard in `tests/facts.test.ts` is a good addition.
- The resume link pin (`src/pages/resume.astro:56`) matches the fixture text. The absent checks for "Family Password" and "Lim Family" on `FeaturedProject.astro` pass.
- The reformatted `landing_selected_work.json` changes layout only; the same claims are present.
- Co-author line on the commit names Opus rather than the session model; not a code issue, noted only.
