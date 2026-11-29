/**
 * Which header link marks where the reader is. Kept free of Astro imports so
 * Vitest can load it.
 */

export interface NavLink {
  href: string;
  /** A path prefix the link stands for, such as "/work/" for every case study. */
  section?: string;
}

/**
 * The link's aria-current value: "page" on the link's own page, "true" on any
 * other page inside its section, and undefined elsewhere.
 */
export function currentState(pathname: string, link: NavLink): 'page' | 'true' | undefined {
  if (pathname === link.href) return 'page';
  if (link.section && pathname.startsWith(link.section)) return 'true';
  return undefined;
}
