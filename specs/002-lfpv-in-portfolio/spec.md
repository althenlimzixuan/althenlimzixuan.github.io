# 002 — Ellovia Vault on the portfolio

- **Status:** Approved (2026-11-29)
- **Roadmap card:** F-013 — Ellovia Vault case study, with althenlimzixuan/althenlimzixuan.github.io#37 (the follow-up of Vault's "Screens move up for the keyboard")
- **Vehicle:** phase

> Reads in about 9 minutes. Written in plain English for you; detail sits in the Appendix.

## Summary

1. This phase adds a second case study, **Ellovia Vault**, at `/work/ellovia-vault/`, and makes it
   findable from the landing page and the resume.
2. It covers **F-013 — Ellovia Vault case study** and your follow-up card **#37**, which asked the
   site to carry Vault's current facts and summarise its keyboard fix. The site has no Vault content
   today, so #37 can only land inside this case study; it closes with this phase.
3. At the end, a prospect sees Vault beside ETP under Selected work, opens it, and reads what Vault
   is, the four decisions that shaped it, and its honest limits, with every fact taken from Vault's
   own docs as of 29 Nov 2026.
4. The biggest call: the case study describes **what Vault is today**, not the redesign you planned
   this evening (decisions 92 to 107). It names no number that the redesign will change (four entry
   types, the Home screen layout), and says once that a redesign is under way. When the redesign
   ships, a short proof pass, like phase 001 for ETP, brings it up to date.
5. Questions for you: **3**, answered 29 Nov: 1: A, 2: A, 3: A (`doc/decisions.md` 9 to 11).

## Questions for the owner

Answered 29 Nov 2026 ("Accept and proceed"): **1: A**, **2: A**, **3: A**.

1. **Where does Vault show on the landing page?** Options: A) a smaller second card under the ETP
   card in Selected work, with its tagline, state and a link; B) no landing card, only the resume
   and a link at the end of the ETP case study; C) two equal cards side by side.
   **Recommended: A** — ETP stays the lead proof (it is in production), and a stranger still sees
   that you ship more than one product without scrolling past anything new.
2. **How much should the page say about who uses Vault today?** Options: A) "In internal testing
   on Google Play with a small group of family testers; not public yet"; B) only "Not public yet".
   **Recommended: A** — it is the honest reason there is no store link, and it names no one: no
   names, ages, phones or countries, and not the family surname that was in the product's first name.
3. **Should the page mention the redesign?** Options: A) one sentence under "Honest limitations":
   a redesign of the app is under way, so the screens will change; B) say nothing about it.
   **Recommended: A** — a prospect who later sees the redesigned app finds the case study was
   straight with them, and the sentence promises no feature.

## Calls I made

1. **Facts come only from Vault's own docs** (its PRD, ADRs, feature list and infrastructure
   notes, read 29 Nov 2026 from `dev`). Every claim on the page is listed with its source in the
   Appendix, and an automated test checks the page against that list, as phase 001 does for ETP.
2. **The name is "Ellovia Vault"** everywhere. The original working name, which carries your
   family surname, appears nowhere on the site, and a test checks that.
3. **No link to anything Vault-related.** The repos are private, there is no public store listing,
   and the product's own website is a "coming soon" page; so the page has no live-demo link and
   no store link (the rule for products not publicly browsable).
4. **The page follows ETP's shape:** the problem, what I built, four decisions, what it looks
   like, honest limitations. Prose only: no scrolling architecture diagram this phase, because the
   one ETP has is bespoke and a second would take another day.
5. **The four decisions** are the ones Vault's ADRs record as load-bearing: (1) the server stores
   only ciphertext it holds no key for, (2) no master password: email plus a passkey, (3) recovery
   without a back door, (4) built for the helper on a phone call: "Notify a member" carries no
   secret. Each security claim names what enforces it (encryption on the phone) and sits next to
   its limit: it does not hold against a server that is itself taken over and hands out fake keys.
6. **#37, the keyboard fix,** is summarised as one line in "What I built": on a small phone, the
   field you are typing in and its button stay above the keyboard. It is framed by who it is for
   (parents not confident with tech), not as a feature of its own. Its release to testers is
   still held, so the page says "built", never "released".
7. **Metrics on the card:** Surfaces shipped "API, Android app"; Delivery phases "14"; Encryption
   "On the device"; State "Internal testing". Admin is not claimed: it was chosen but never hosted.
8. **Role reads "Solo — product, API, mobile, infrastructure"** and period "2026 — present",
   matching ETP's card. Tell me if either is wrong.
9. **Stack shown:** Go, Gin, Wire, GORM, PostgreSQL, Cloud SQL, Redis, React Native, Expo,
   TypeScript, libsodium, Terraform, Cloud Run.
10. **Nothing private reaches the page:** no family members, phone models or countries, cloud
    project or resource names, costs, build ids or private links (Appendix, list B).
11. **The resume's Selected work** gets a short Vault entry under ETP, with a link. Its Profile
    paragraph and the About section stay as they are (they name ETP as the most recent build).
12. **The Ellovia brand wording** ("both products are part of Ellovia") is F-014, its own card.
    This page says "Ellovia Vault" and nothing about the family of products.
13. **Codex spec review:** verdict minor, one finding. Codex doc F1: wording only, rated minor
    (the security claims read as absolute; reworded in call 5 and step 6 to name what enforces
    them, beside their limit). Codex could not see Vault's docs; every claim was checked against
    them by hand (Appendix A).

## Features

### F-013 — Ellovia Vault case study (with #37)

**Why:** Ellovia Vault is the second Ellovia product and the site shows only ETP; a second case
study is proof you ship more than one product. #37 asked for Vault's current facts on the site.

**Use case:** A prospect opens the Ellovia Vault case study and reads how it was built, with no
live link until its store listing is public.

**Test script** (on the local preview: `npm run build && npm run preview` from `staging`):

1. Do: Open `/` and scroll to Selected work → Expect: the ETP card, then a smaller Ellovia Vault
   card with its tagline, "Internal testing", and "Read the case study →".
2. Do: Click the Vault card's link → Expect: `/work/ellovia-vault/` opens; the page title and the
   browser tab both read "Ellovia Vault".
3. Do: Read the facts at the top and the stack list → Expect: "API, Android app", "14" phases,
   "On the device", "Internal testing"; PostgreSQL and libsodium are in the stack; Django is not.
4. Do: Look for a live-demo or store link → Expect: there is none (by design: Vault is not public
   yet, and its website is a "coming soon" page).
5. Do: Read "What I built" → Expect: an API and an Android app; a short list of what shipped,
   including that the field you type in stays above the keyboard on small phones (this is #37).
6. Do: Read the four decisions → Expect: entries reach the server only as ciphertext, names
   included, because they are encrypted on the phone, and the same section says this does not hold
   against a server that is itself taken over; there is no master password; recovery uses a passkey backup, approving a new phone from the old one, or
   a recovery code with a 72-hour hold; a "Notify" alert carries no secret.
7. Do: Read "Honest limitations" → Expect: Android only; not public yet; no independent security
   review of the encryption yet; it does not protect against a server that is itself taken over;
   recovery through trusted contacts is not built; a redesign is under way, so the screens will
   change; it is in internal testing with a small group of family testers, naming no one.
8. Do: Press Ctrl+F on the Vault page and search "Family Password" → Expect: no match (by design:
   the product's first name carried the family surname).
9. Do: Open `/resume/` and read Selected work → Expect: Ellovia Vault appears under ETP, with
   "Read the case study →" opening `/work/ellovia-vault/`.
10. Do: Open `/work/etp/` → Expect: the ETP case study is unchanged, architecture walkthrough
    included.

## UX outline

1. **Landing, Selected work:** the ETP card as today; under it, one compact card per other featured
   project: title (linked), tagline, its State metric and "Read the case study →". No metrics grid,
   no stack chips, so ETP stays the lead.
2. **`/work/ellovia-vault/`:** the same page layout as ETP's case study (eyebrow with role and
   period, the tagline as the lede, prose, the closing call to action). No lead diagram.
3. **`/resume/`, Selected work:** a second `h3` entry under ETP, three or four lines and a link.

**QA seeds:** none (static content).

## Infrastructure

[Infrastructure](../../doc/infra.mmd)

Added or changed in this phase: no change. One new static page, built and served as today.

## Out of scope

- The Ellovia brand wording across the site (F-014, its own card).
- Links to the live Ellovia products (F-010), including a Vault store link once it is public.
- A scrolling architecture diagram for Vault.
- Anything about the redesign's new features (six entry types, attachments, Family Assistance,
  the Inbox): they are planned, not built.
- Changing the landing page's About section or the resume's Profile paragraph.

### Settled by the owner

Decided by the owner (`doc/decisions.md`): not findings unless the code breaks one.

- Decision 5: Postgres or MySQL in the skills list and services? → Both, side by side; Vault runs on Postgres.
- Decision 6: Rename ETP on the site? → "ETP — Ellovia Trip Planner"; the /work/etp/ address stays.
- Decision 8: A Vault case study, and the Ellovia brand? → Vault case study as F-013; the brand wording is F-014, its own card.
- Decision 9: Where does Vault show on the landing page? → A smaller second card under the ETP card.
- Decision 10: How much to say about who uses Vault today? → "In internal testing on Google Play with a small group of family testers; not public yet", naming no one.
- Decision 11: Mention the Vault redesign? → One sentence under Honest limitations.

## Appendix

<details>
<summary>Detail for those who want it</summary>

**A. Every claim and its source** (all in the Vault docs repo on `dev`, read 29 Nov 2026)

| Claim on the page | Source |
|---|---|
| A family password manager; parents and the adult children who help them | `doc/north-star.md` (Who it is for); `doc/PRD.md` §2 |
| Parents keep logins on paper or phone a child | `doc/PRD.md` §1 |
| Entries are encrypted on the phone with libsodium; the whole entry, name and type included, is ciphertext | ADR 0003 (Decision, Key hierarchy) |
| The server sees ids, memberships, timestamps, sizes and push tokens, never names, fields or recovery codes | ADR 0003 (What the server can see) |
| Not protected against an actively compromised server | ADR 0003 |
| Independent review of the encryption before release, not yet done | ADR 0003 (last line); no record of it done |
| Email plus passkey, no master password; Google sign-in at sign-up only, never unlocks the vault | ADR 0004; `doc/decisions.md` 3 and 55 |
| Recovery: passkey backup of the account key; approve a new phone by QR; 40-digit recovery code, 72-hour hold, "This wasn't me" | ADR 0010; ADR 0018 and F-018; ADR 0013 |
| Recovery contacts and operator recovery not built | `doc/features.yaml` F-021, F-022 (`todo`); ADR 0005 |
| Notify: a push carries only the sender's name and an opaque id | `doc/PRD.md` FR-22, BR-8; F-004 passed 29 Nov |
| Keyboard: the field and its button stay above the keyboard | F-030 passed 28 Nov (phase 014); release held |
| Offline reading, over-the-air updates, Google sign-in shipped | F-020, F-028, F-016 (`passed`) |
| API: Go, Gin, Wire, GORM over PostgreSQL on Cloud SQL, Redis; Cloud Run; Terraform | ADR 0001, 0009, 0015; `doc/infra/README.md`; the API's `go.mod` |
| Android app: React Native on Expo, TypeScript | the mobile app's `package.json`; F-026 |
| Android only; App Store parked | `doc/decisions.md` 62; `doc/PRD.md` §4 |
| Google Play internal testing only; no public listing | F-026; F-008 (`todo`); ADR 0014 |
| 14 delivery phases done (002 to 015) | `specs/` (14 with `stage: done`) |
| Admin chosen (Django) but not hosted | ADR 0006; ADR 0015 (`enable_admin = false`) |
| A redesign is under way | `doc/decisions.md` 92 to 107; F-038 (`picked`) |

**B. Kept off the page:** the family surname and the product's first name; any family member, their
phones or countries; the cloud project id and resource names; billing and cost figures; build,
update, deploy and commit ids; private repo, issue and page links; DNS and signing-key details.

**C. Tests added:** a facts fixture for Vault (every claim in A that the page states, plus absent
phrases: the first name, "Django", any store or demo URL), checked by the same test as ETP's; and a
check that the landing page lists every featured project.

</details>
