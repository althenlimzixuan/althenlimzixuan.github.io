/**
 * Layout rules, checked against the BUILT CSS (phase 003, F-011).
 *
 * The site uses side margins, not width caps, to decide where content stops
 * (decisions 7 and 13): one `--gutter` value of 16, 24 or 32 px on the page
 * frame, and one reading width (38rem) on paragraphs. These rules fail when a
 * cap comes back, the margin goes missing, paragraphs lose their reading
 * width, or a card column is too wide to fit a 320 px phone (#46).
 *
 * They read the CSS the browser gets, not the source: Astro inlines small
 * pages' CSS into the HTML and the minifier rewrites what it keeps, so the
 * source being right is not evidence (see verify-built-css.mjs).
 */

/** What each rule catches, and the fix, in one line. */
export const LAYOUT_RULES = {
  'page-capped':
    'the page frame (.page) has a max width again; side margins (--gutter) decide where content stops, not a cap',
  'removed-token':
    '--w-page or --w-hero is back; both were deleted in phase 003, use --gutter for margins and --w-prose for reading width',
  'no-gutter': 'no .page rule uses var(--gutter) for its side margin',
  'gutter-steps':
    '--gutter must be defined as 1rem, 1.5rem (from 40rem) and 2rem (from 64rem), the ui-ux-pro-max margins',
  'no-paragraph-measure':
    'no `main p` rule keeps paragraphs at the reading width (max-width: var(--w-prose))',
  'grid-min-too-wide':
    'a grid column minimum is wider than a 320 px phone leaves (288 px); write minmax(min(<size>, 100%), 1fr)',
  'wide-cap':
    'a max width wider than the reading width (38rem) is set; use the side margins instead of a cap',
};

/** A 320 px phone minus two 16 px margins. */
export const PHONE_COLUMN_PX = 288;

/** The 38rem reading width. */
export const READING_WIDTH_PX = 608;

const REM_PX = 16;

/**
 * Every innermost `selector{declarations}` block. Nested `@media` blocks
 * yield their inner rules, since `[^{}]` cannot cross a brace.
 *
 * @param {string} css
 * @returns {{selectors: string[], decls: string}[]}
 */
function blocks(css) {
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({
    selectors: m[1].split(',').map((s) => s.trim()),
    decls: m[2],
  }));
}

/**
 * The values of a block's max-width and max-inline-size declarations.
 *
 * @param {string} decls
 * @returns {string[]}
 */
function maxSizes(decls) {
  return [...decls.matchAll(/max-(?:width|inline-size)\s*:\s*([^;]+)/g)].map((m) => m[1].trim());
}

/**
 * A bare rem or px length in pixels, or null for anything else (%, none, var(…)).
 *
 * @param {string} value
 * @returns {number | null}
 */
function lengthPx(value) {
  const m = value.match(/^([\d.]+)(rem|px)$/);
  if (!m) return null;
  return m[2] === 'rem' ? Number(m[1]) * REM_PX : Number(m[1]);
}

const isPage = (selector) => /\.page(?![\w-])/.test(selector);

/**
 * The ids of the layout rules the CSS breaks, sorted.
 *
 * @param {string} css all of a build's CSS, joined
 * @returns {string[]}
 */
export function layoutFailures(css) {
  const all = blocks(css);
  const failures = new Set();

  const pageBlocks = all.filter((b) => b.selectors.some(isPage));
  if (pageBlocks.some((b) => maxSizes(b.decls).some((v) => v !== 'none'))) {
    failures.add('page-capped');
  }

  if (/--w-(page|hero)\b/.test(css)) failures.add('removed-token');

  if (!pageBlocks.some((b) => b.decls.includes('var(--gutter)'))) failures.add('no-gutter');

  const steps = ['1rem', '1.5rem', '2rem'];
  if (!steps.every((v) => new RegExp(`--gutter:\\s*${v.replace('.', '\\.')}(?![\\d.])`).test(css))) {
    failures.add('gutter-steps');
  }

  const measured = all.some(
    (b) =>
      b.selectors.includes('main p') && maxSizes(b.decls).includes('var(--w-prose)'),
  );
  if (!measured) failures.add('no-paragraph-measure');

  for (const m of css.matchAll(/minmax\(\s*([\d.]+)(rem|px)\s*,/g)) {
    const px = m[2] === 'rem' ? Number(m[1]) * REM_PX : Number(m[1]);
    if (px > PHONE_COLUMN_PX) failures.add('grid-min-too-wide');
  }

  const wide = all.some((b) =>
    maxSizes(b.decls).some((v) => {
      const px = lengthPx(v);
      return px !== null && px > READING_WIDTH_PX;
    }),
  );
  if (wide) failures.add('wide-cap');

  return [...failures].sort();
}

/**
 * The contents of each `<style>` block in a built HTML page, in order.
 *
 * @param {string} html
 * @returns {string[]}
 */
export function extractStyleBlocks(html) {
  return [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]);
}
