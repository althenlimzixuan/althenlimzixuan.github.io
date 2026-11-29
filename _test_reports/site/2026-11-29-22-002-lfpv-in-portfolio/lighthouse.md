# Lighthouse from CI, phase 002

Read from the `lhr-*.json` files in each run's Lighthouse artifact (`gh run download <run>`), one
file per page per run, 3 runs per page. Median of the 3 performance scores; lowest accessibility
score.

| Page | Base: run 46137084489 at a461fb3 | Final: run 46272378697 at 9cfdd8a |
|---|---|---|
| `/` | performance 97/97/97 (median 97), accessibility 100 | performance 97/97/97 (median 97), accessibility 100 |
| `/work/etp/` | 98/98/98 (98), 100 | 98/98/98 (98), 100 |
| `/work/ellovia-vault/` | new page | 98/98/98 (98), 100 |
| `/how-i-build/` | 98/98/98 (98), 100 | 98/98/98 (98), 100 |
| `/resume/` | 98/98/98 (98), 100 | 98/98/98 (98), 100 |

The base is phase 001's final run. The phase's base on `origin/dev` (3f3e110) differs from a461fb3
in code only by the one-line ETP title rename in `src/content/projects/etp.mdx` and
`src/pages/resume.astro` (`git diff --stat a461fb3 3f3e110 -- src`, commit 042edb2); no run of 3f3e110
has a Lighthouse artifact, as its merges into `dev` changed only `doc/`.

9cfdd8a is the final code commit of phase 002.
