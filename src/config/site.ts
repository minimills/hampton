/**
 * Clinic details, navigation and shared page copy.
 *
 * Every value comes from `src/data/site.json`, which is edited in Pages CMS.
 * This file adds types and the one derived value (the tel: link).
 */
import siteData from '../data/site.json';

export type NavChild = { label: string; href: string; description?: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const SITE = {
  ...siteData,
  locale: 'en-GB',
  phoneHref: `tel:${siteData.phoneDial}`,
};

/** Where "Book a visit" points until the booking step is built (CLAUDE.md §0). */
export const BOOK_HREF = '/contact';

/** A dropdown is rendered only when the item actually has children. */
export const NAV: NavItem[] = siteData.nav.map((item) => ({
  label: item.label,
  href: item.href,
  children: item.children && item.children.length > 0 ? item.children : undefined,
}));

export const FOOTER_COLUMNS = siteData.footerColumns;
