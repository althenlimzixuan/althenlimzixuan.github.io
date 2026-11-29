# Later

Parked review findings. Pal never recommends from this list; it comes back at the north-star review
every 5 phases, where each line is promoted, dropped or kept. One line per item.

- 2026-11-28 — The architecture diagram's not-yet-reached (future) tier draws labels at about 1.3:1 contrast; decorative and aria-hidden, the step text repeats every label, existing design (source: pal-review-ui, phase 001)
- 2026-11-28 — `scripts/reports.mjs` wiring (preflight, the real spawn) has no automated test; it is proved by a real `npm run reports` run each phase (source: pal-review-tests, phase 001)
- 2026-11-29 — The ETP case study says "A walkthrough will be added here once one is recorded", which points at missing evidence; remove it or add a product visual (source: Codex uiux r2 F1, phase 002)
- 2026-11-29 — `scripts/verify-built-css.mjs` wiring (reading dist, pooling, printing) has no automated test; it is proved by a planted-rule run each time it changes (source: pal-review-tests and pal-review-errors, phase 003)
- 2026-11-29 — The nested-page margin and the case-study eyebrow's reading-width opt-out are guarded only by render measurements, not by the layout check (source: pal-review-tests, phase 003)
- 2026-11-29 — `grid-min-too-wide` reads only rem and px minimums inside minmax(); em or ch minimums and fixed column lists such as `20rem 1fr` are not checked (source: pal-review-errors, phase 003)
- 2026-11-29 — At 1440 px the hero headline breaks at the hyphen ("end-/to-end"); a non-breaking hyphen would need a glyph the latin subset may lack (source: pal-review-ui, phase 003)
- 2026-11-29 — Below 960 px the scrolly diagram stays on step one while the reader scrolls the steps; existing progressive-enhancement design, unchanged by phase 003 (source: Codex uiux F1, phase 003)
