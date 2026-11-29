# review-code: 002-lfpv-in-portfolio

Verdict: minor (0 critical, 0 major, 2 minor)

Checked: diff of `docs/002-lfpv-in-portfolio` against `origin/dev` (src, tests, fixtures, CLAUDE.md, lighthouse config, spec). `npx vitest run`: 5 files, 162 tests passed.

1. [minor] Grammar slip in "What I built": "the field you type in and its button stays above the keyboard" has a plural subject and a singular verb. Same paragraph has an unwrapped long line after "Notify a member, which asks another member to look at a record." (cosmetic, renders fine) - src/content/projects/ellovia-vault.mdx:65-70 - Fix: "stay above the keyboard".
2. [minor] Decision 1's opening paragraph is one run-on sentence that states the claim and its limit together; the limit reads as an afterthought. The spec asked for the claim to sit "next to its limit", which it does, but the sentence is hard to scan - src/content/projects/ellovia-vault.mdx:83 - Fix: split in two sentences ("...encrypted on the phone, names included. This does not hold against a server that is itself taken over and hands out fake keys.") and update the matching phrase in `tests/unit_test/vault_facts.json` if it quotes it.

Confirmed fine:
- `splitFeatured` is pure, Astro-free, deterministic (order then id), and throws the same message as before; covered by fixture-driven tests (`tests/unit_test/featured_split.json`).
- ETP lead card is unchanged. `etp` lead diagram stays gated on `entry.id === 'etp'` (`src/pages/work/[...slug].astro:29`).
- Compact cards: no `opacity: 0`, no animation, no italic, tokens only; the new `.state` class is mono, which fits the typography rules.
- `liveUrl: null` with `livePubliclyBrowsable: false`: no live or store link anywhere on the Vault page, landing card or resume entry.
- No fabricated claims seen; every claim maps to the spec's Appendix A. Admin is not claimed, the redesign gets one sentence, and no family surname or product first name appears.
- `/work/ellovia-vault/` added to `.lighthouserc.json`; `CLAUDE.md` content-model row updated.
- Resume `section p + h3` spacing rule is scoped and only touches the new entry.
