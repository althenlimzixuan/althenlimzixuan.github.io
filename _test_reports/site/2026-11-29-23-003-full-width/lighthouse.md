# Lighthouse from CI, phase 003

Read from the `lhr-*.json` files in each run's Lighthouse artifact (`gh run download <run>`), one
file per page per run, 3 runs per page. Median of the 3 performance scores; lowest accessibility
score.

| Page | Base: run 46272378697 at 9cfdd8a | Final: run 46280922800 at 4117135 (code 1827fdd) |
|---|---|---|
| `/` | performance 97/97/97 (median 97), accessibility 100 | performance 97/97/97 (median 97), accessibility 100 |
| `/work/etp/` | 98/98/98 (98), 100 | 98/98/98 (98), 100 |
| `/work/ellovia-vault/` | 98/98/98 (98), 100 | 98/98/98 (98), 100 |
| `/how-i-build/` | 98/98/98 (98), 100 | 98/98/98 (98), 100 |
| `/resume/` | 98/98/98 (98), 100 | 98/98/98 (98), 100 |

The base is phase 002's final run. The phase's base on `origin/dev` (c84e9fa) has the same code as
9cfdd8a (`git diff --stat 9cfdd8a origin/dev -- src scripts astro.config.mjs package.json`: no
change); its later merges into `dev` changed only `doc/` and `specs/`.
