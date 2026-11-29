# 003 — Use the full screen width

- **Status:** Approved (2026-11-29)
- **Roadmap card:** F-011 — Use the full screen width, with althenlimzixuan/althenlimzixuan.github.io#46 (the landing page scrolls sideways at 320 px)
- **Vehicle:** phase

> Reads in about 7 minutes. Written in plain English for you; detail sits in the Appendix.

## Summary

1. This phase removes the two width limits that keep every page in a centred column (68rem for
   the page, 46rem for the hero) and lets side margins decide where content stops, as you asked in
   decision 7.
2. It covers **F-011 — Use the full screen width**, and the open bug **#46**: on a 320 px phone the
   landing page scrolls sideways because the "What I do" cards are too wide. Both are the same
   piece of CSS, so they ship together.
3. At the end, on a wide screen, the header, the hero and every section reach from one side margin
   to the other, while each paragraph still wraps at a comfortable reading length.
4. The margins are the ones the ui-ux-pro-max skill recommends: **16 px on phones, 24 px from
   640 px wide, 32 px from 1024 px wide**. The biggest call: paragraphs keep their reading width
   and sit on the left margin, in line with the headings; they are not stretched and not centred.
5. Questions for you: **1**, answered 29 Nov: 1: A (`doc/decisions.md` 13).

## Questions for the owner

Answered 29 Nov 2026 ("Accept all"): **1: A**.

1. **What margin on very wide screens (wider than 1440 px)?** Options: A) the skill's 32 px at
   every width from 1024 px up, so a 2560 px monitor uses its whole width; B) 32 px up to
   1440 px, then the margin grows with the screen (about 5% of the width each side: about 96 px at
   1920 px, 128 px at 2560 px). **Recommended: A** — it is the skill's recommendation, it is one
   simple rule, and it does what you asked: use the screen, with margins and no caps.

## Calls I made

Small decisions already made. Tell me if you disagree with any.

1. **One home for the margin.** The margin is one value in `src/styles/tokens.css` (16, 24 or
   32 px by screen width), and the page frame in `global.css` uses it. The 68rem and 46rem limits
   are deleted, not just unused, so nothing can quietly bring a cap back.
2. **One home for the reading width.** Paragraphs keep the existing 38rem reading width (about
   65 to 75 characters a line, the skill's rule), now set once for every paragraph on the site
   instead of in separate places.
3. **Headlines may run wide, but in even lines.** The hero headline loses its 46rem limit and
   takes the full text column; long headlines break into lines of about equal length instead of
   one long line and a short leftover word.
4. **The hero drawing moves to the right margin.** On screens 960 px and wider it sits at the far
   right, so the hero fills the width.
5. **Cards spread out.** The "What I do" cards fill the width in as many columns as fit (three or
   four on a wide screen). Each card's description still wraps at reading width.
6. **#46 is fixed in the same rule:** a card column may shrink below its usual minimum when the
   screen is narrower than it, so a 320 px phone never scrolls sideways.
7. **The thread stays where it is** (the thin line down the left of the landing page), halfway
   inside the margin. On phones the text sits 8 px from it instead of 16 px, because the phone
   margin shrinks from 24 px to the skill's 16 px.
8. **Printing does not change.** The printed resume already ignores page widths; it stays as it is.
9. **Fonts, sizes and colours do not change.** Only where content stops changes.
10. **The closing call to action and the not-found page lose their 38rem box too.** Their
    headings run wide like every other heading; their paragraphs keep the reading width.
11. **Codex doc F1: rated minor, fixed** (the two boxes above were in the Appendix table but not
    named in the spec; naming them changes nothing you approved on the card).
12. **The case-study bodies stay one reading column** on the left margin. On a very wide screen
    there is empty space to their right; filling it (side notes, two columns) would be a new
    design, not a width change, so it is out of scope.

## Features

### F-011 — Use the full screen width

**Why:** You want pages to use the screen's width instead of sitting in narrow centred columns;
side margins, not width caps, should set where content stops.

**Use case:** A visitor on a wide screen sees the hero and every section fill the screen, inside
even side margins, while paragraphs keep a readable line length.

**Test script** (on the local preview: `npm run build && npm run preview` from `staging`, in a
browser window at least 1440 px wide):

1. Do: Open `/` → Expect: the site name in the header, the hero headline and every section
   heading start the same short distance (about 32 px) from the window's left edge; the header
   links end about 32 px from the right edge. No wide empty bands on either side.
2. Do: Look at the hero → Expect: the headline runs across the width in lines of about equal
   length; the drawing beside it sits near the right margin; the paragraph under the headline
   wraps at a comfortable reading length (about 65 to 75 characters a line).
3. Do: Scroll to "What I do" → Expect: the cards spread across the full width in three or more
   columns; each card's description wraps at reading length.
4. Do: Scroll to "Selected work", "How I build", "About" and the closing call to action → Expect:
   each section's heading starts at the same left margin; the closing heading is no longer held
   in a narrow box; paragraphs keep their reading length.
5. Do: Open `/work/etp/`, then `/resume/`, then a page that does not exist (`/nope/`) → Expect:
   the title starts at the same left margin as on `/`; the ETP architecture module uses the wider page; body paragraphs keep their reading length
   and line up with the title (by design: case-study text stays one reading column, so on a very
   wide screen there is empty space to its right).
6. Do: Make the window 320 px wide (browser developer tools, device toolbar, width 320) and open
   `/`, `/work/etp/` and `/resume/` → Expect: no page scrolls sideways, and the margins are about
   16 px (this is #46).
7. Do: Open `/resume/` and use the browser's print preview → Expect: it looks as it did before
   this phase.

## UX outline

1. Every page: the header, the main content and the footer reach from margin to margin.
2. Landing: hero headline wide, drawing at the right; cards in as many columns as fit; the thread
   unchanged.
3. Case studies, "How I build", resume, not-found page: title and lead modules use the width;
   paragraphs stay at reading width on the left margin.

**QA seeds:** none (a static site; every page is built from the content already in the repo).

## Infrastructure

[Infrastructure](../../doc/infra.mmd)

Added or changed in this phase: no change.

## Out of scope

- New layouts for wide screens: side notes, two-column case studies, a wider type scale.
- Centring the reading column (you asked for margins, not centred columns).
- The other approved cards, F-012 (WhatsApp and LinkedIn contact) and F-014 (the Ellovia brand):
  each runs as its own card after this one.
- Changing the font sizes, colours or the 38rem reading width itself.

### Settled by the owner

Decided by the owner (`doc/decisions.md`): not findings unless the code breaks one.

- Decision 7: The hero and page width caps (46rem and 68rem): change them now or as their own card? How far should "maximize" go? → Own card F-011. Use side margins instead of width caps, with the margin recommended by the ui-ux-pro-max skill; paragraphs keep a readable line length.
- Decision 13: What margin on very wide screens (wider than 1440 px)? → A. The skill's 32 px at every width from 1024 px up (16 px on phones, 24 px from 640 px), so a wide monitor uses its whole width.
- Decision 12: Keep the owner's gate on the sign-off and ship PRs? → No: PF runs with `auto-promote`; the ship PR still waits for the owner's staging test.

## Appendix

<details>
<summary>Detail for those who want it</summary>

**Where the limits are today** (all removed or replaced):

| Place | Today | After |
|---|---|---|
| `tokens.css` | `--w-page: 68rem`, `--w-hero: 46rem` | deleted; `--gutter` added (1rem, 1.5rem from 40rem, 2rem from 64rem) |
| `global.css` `.page` | `max-width: 68rem`, 24 px side padding | no max width; side padding `--gutter` |
| `Hero.astro` | 46rem, then 68rem from 60rem; text 46rem | no cap; text column takes the free width |
| `ProseLayout.astro` `.head` | 46rem | no cap |
| `resume.astro` `.resume` | 46rem (screen only) | no cap |
| `ServiceList.astro` | columns at least 19rem | at least `min(19rem, 100%)` (#46) |
| `ClosingCta.astro` `.inner`, `404.astro` `.notfound` | 38rem box around heading and text | no box; their paragraphs follow the one rule below |
| `.prose`, hero lede, card tagline, scrolly step | 38rem each, in separate places | one rule: every paragraph at most 38rem |

**The margin values come from the ui-ux-pro-max skill** (its responsive padding rule: 16, 24 and
32 px, at the 640 px and 1024 px steps). The same skill also suggests an 80rem cap on page width;
that part is not used, because decision 7 replaces caps with margins.

**Reading width.** 38rem in Source Serif 4 at the base size is about 65 to 75 characters a line,
which is the skill's line-length rule. It is kept as the one width limit, on paragraphs only.

**Even headline lines** use the CSS `text-wrap: balance` rule. A browser without it wraps as today;
nothing breaks.

**Checks.** The built CSS is checked (as `npm run verify:css` does) so that the page frame has no
maximum width and paragraphs keep the reading width; the existing Lighthouse (95 or more) and link
checks run as usual.

</details>
