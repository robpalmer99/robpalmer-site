/**
 * Last substantive content change per page, from git history of the page/data
 * files — NOT build time (a fake lastmod teaches Google to ignore the field).
 * Consumed by sitemap.ts (<lastmod>) and the service/vertical page templates
 * (WebPage dateModified), so the sitemap and the on-page schema always agree.
 * Bump the relevant date whenever a page's copy actually changes.
 */

export const STATIC_UPDATED: Record<string, string> = {
  '': '2026-11-28',
  '/about': '2026-10-19',
  '/services': '2026-11-10',
  '/verticals': '2026-03-01',
  '/case-studies': '2026-06-11',
  '/case-studies/belron-safelite-523m-campaign': '2026-11-28',
  '/case-studies/apple-direct-mail-campaign': '2026-11-28',
  '/testimonials': '2026-03-12',
  '/portfolio': '2026-10-21',
  '/blog': '2026-06-12',
  '/contact': '2026-06-11',
  '/call': '2026-06-11',
  '/tools': '2026-06-11',
  '/tools/headline-analyzer': '2026-06-12',
  '/tools/copywriting-rates-calculator': '2026-06-12',
  '/privacy': '2026-02-28',
  '/terms': '2026-02-28',
}

// services.ts: all entries last swept 2026-05-07 (hype-word audit); later
// targeted edits override below.
const SERVICE_UPDATED_DEFAULT = '2026-05-07'
const SERVICE_UPDATED: Record<string, string> = {
  'creative-strategist': '2026-10-19',
  'creative-team': '2026-11-10',
  'google-ads-management': '2026-11-12',
  'vsl-copywriter': '2026-11-10',
  'direct-response-copywriter': '2026-10-09',
  'ai-marketing-consultant': '2026-11-28',
  'ai-copywriting-consultant': '2026-11-28',
  'executive-speechwriter': '2026-11-28',
  'conversion-rate-optimization': '2026-09-22',
}

// verticals.ts: all entries last touched 2026-06-11 (hero CTA change).
const VERTICAL_UPDATED_DEFAULT = '2026-06-11'
const VERTICAL_UPDATED: Record<string, string> = {
  'corporate-copywriter': '2026-11-28',
  'info-product-copywriter': '2026-10-19',
  'saas-copywriter': '2026-10-19',
  'clickbank-copywriter': '2026-10-19',
  'financial-copywriter': '2026-12-08',
  'health-supplement-copywriter': '2026-10-19',
  'ecommerce-dtc-copywriter': '2026-10-19',
}

export function serviceUpdated(slug: string): string {
  return SERVICE_UPDATED[slug] || SERVICE_UPDATED_DEFAULT
}

export function verticalUpdated(slug: string): string {
  return VERTICAL_UPDATED[slug] || VERTICAL_UPDATED_DEFAULT
}

/**
 * Schema.org dates as full ISO date-times with a zone. Content dates are stored
 * as YYYY-MM-DD; a bare date leaves the zone to the reader's guess.
 */
export function isoDateTime(d: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T00:00:00+00:00` : d
}
