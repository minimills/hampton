/**
 * THE single integration settings file (CLAUDE.md §8).
 *
 * Every integration reads PUBLIC_* env vars and must hide itself or fall back
 * when it is not configured. The site must build and work with all of them off.
 * Never hard-fail on a missing variable.
 */

const env = import.meta.env as Record<string, string | undefined>;

const str = (key: string): string | null => {
  const value = env[key];
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : null;
};

const bool = (key: string, fallback = false): boolean => {
  const value = str(key);
  if (value === null) return fallback;
  return value === 'true' || value === '1';
};

export const integrations = {
  /** Pagefind static search. Off → search UI hidden, /search explains why. */
  search: {
    get enabled() { return bool('PUBLIC_SEARCH_ENABLED'); },
  },

  /** Umami analytics. Off → no script emitted. */
  analytics: {
    get url() { return str('PUBLIC_UMAMI_URL'); },
    get siteId() { return str('PUBLIC_UMAMI_SITE_ID'); },
    get enabled() { return this.url !== null && this.siteId !== null; },
  },

  /** Uptime Kuma status page. Off → footer status badge hidden. */
  status: {
    get url() { return str('PUBLIC_STATUS_URL'); },
    get enabled() { return this.url !== null; },
  },

  /** Easy!Appointments (later). Off → Book buttons fall back to /contact + tel:. */
  booking: {
    get url() { return str('PUBLIC_BOOKING_URL'); },
    get enabled() { return this.url !== null; },
  },

  /** Listmonk newsletter (later). Off → newsletter form hidden. */
  newsletter: {
    get url() { return str('PUBLIC_LISTMONK_URL'); },
    get listId() { return str('PUBLIC_LISTMONK_LIST_ID'); },
    get enabled() { return this.url !== null && this.listId !== null; },
  },

  /** Invoice Ninja (later). Off → "Pay online" link hidden. */
  invoicing: {
    get url() { return str('PUBLIC_INVOICE_URL'); },
    get enabled() { return this.url !== null; },
  },
} as const;
