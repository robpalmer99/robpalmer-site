import { withSentryConfig } from '@sentry/nextjs';
import type { NextConfig } from 'next'

// Next.js's React Refresh hot-reload runtime uses eval() to register modules,
// so `'unsafe-eval'` is required in dev mode or hydration silently fails (FadeIn
// stays at opacity:0, page appears blank). Production builds don't use react-refresh
// and keep the strict CSP.
const isDev = process.env.NODE_ENV === 'development'
const devEval = isDev ? " 'unsafe-eval'" : ''

const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    // Matches CSP frame-ancestors 'none' (which modern browsers prefer);
    // this is the legacy-browser fallback.
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
  {
    // OpenAI Ads pixel: SDK + pixel-config load from bzrcdn.openai.com, events
    // post to bzr.openai.com (hosts read from oaiq.min.js, 2026-10-23).
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${devEval} https://assets.calendly.com https://va.vercel-scripts.com https://vitals.vercel-insights.com https://www.googletagmanager.com https://browser.sentry-cdn.com https://bzrcdn.openai.com`,
      "worker-src 'self' blob:",
      "style-src 'self' 'unsafe-inline' https://assets.calendly.com",
      "img-src 'self' data: https:",
      "font-src 'self'",
      "connect-src 'self' https://calendly.com https://assets.calendly.com https://va.vercel-scripts.com https://vitals.vercel-insights.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.sentry.io https://*.ingest.us.sentry.io https://bzrcdn.openai.com https://bzr.openai.com",
      "frame-src https://calendly.com",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      'upgrade-insecure-requests',
    ].join('; '),
  },
]

const nextConfig: NextConfig = {
  outputFileTracingRoot: import.meta.dirname ?? process.cwd(),
  pageExtensions: ['ts', 'tsx'],
  // Inline the per-page stylesheet into the HTML: Lighthouse flags the 15KB
  // CSS file as render-blocking (~110ms, part of the mobile LCP render delay).
  // CSP already allows 'unsafe-inline' for styles.
  experimental: {
    inlineCss: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
      {
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/downloads/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ]
  },
  async redirects() {
    const oldBlogSlugs = [
      '/10-ways-to-halve-your-google-ad-spend-and-double-your-leads',
      '/forget-features-benefits-to-sell-more-focus-on-this-instead',
      '/how-to-deploy-the-pyramid-of-promises-to-maximize-trust-and-sales',
      '/how-to-sell-with-stories-turning-emotion-into-cash-in-the-bank',
      '/borrow-the-money-making-secrets-of-political-fundraisers',
      '/how-to-out-compete-big-brands-without-losing-your-shirt',
      '/the-ultimate-writers-guide-to-good-style',
      '/are-you-making-these-mistakes-in-email-marketing',
      '/why-you-should-love-saturated-markets-dive-right-in',
      '/customer-lifetime-value-win-the-facebook-ads-auction-every-time-2',
      '/aerodynamic-copywriting',
      '/copywriter-101-killer-copywriting-strategies-that-make-more-sales',
      '/the-p-for-persuasion-copywriting-system-a-principle-that-pimps-your-profits',
      '/nepal',
      '/secret-weapon',
      '/podcast-guest',
      '/sales-funnel-optimization-the-weakest-link-problem',
    ]

    return [
      {
        source: '/industries',
        destination: '/verticals',
        permanent: true,
      },
      {
        source: '/industries/:slug',
        destination: '/verticals/:slug',
        permanent: true,
      },
      // Old WordPress tag pages
      {
        source: '/tag/:path*',
        destination: '/',
        permanent: true,
      },
      // Old WordPress category pages
      {
        source: '/category/:path*',
        destination: '/',
        permanent: true,
      },
      // Old WordPress root pagination
      {
        source: '/page/:path*',
        destination: '/blog',
        permanent: true,
      },
      // Old WordPress pages with traffic — redirect to best equivalent
      {
        source: '/17-proven-bullet-point-tactics-that-skyrocket-engagement-sales',
        destination: '/blog/copywriting-bullet-points',
        permanent: true,
      },
      {
        source: '/how-a-secret-weapon-hit-523m-in-sales-saved-hundreds-of-lives',
        destination: '/case-studies/belron-safelite-523m-campaign',
        permanent: true,
      },
      {
        source: '/apple',
        destination: '/',
        permanent: true,
      },
      {
        source: '/home-cloned-at-2023-06-04-001834',
        destination: '/',
        permanent: true,
      },
      // Service slug typo
      {
        source: '/services/sales-page-copywriting',
        destination: '/services/sales-page-copywriter',
        permanent: true,
      },
      // Old WordPress pages
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      // Old blog posts with topical redirects
      {
        source: '/10-easy-ways-to-improve-your-google-ads-click-through-rate',
        destination: '/blog/google-ads-copywriting',
        permanent: true,
      },
      {
        source: '/understanding-the-buyers-journey-aka-how-to-sell-a-horse',
        destination: '/blog/direct-response-decision-framework',
        permanent: true,
      },
      {
        source: '/talk-em-down-from-the-ledge-marketing-save-your-prospect-from-making-a-suicidal-mistake',
        destination: '/blog/conversion-copywriting',
        permanent: true,
      },
      {
        source: '/10-compelling-reasons-to-ditch-google-and-switch-to-facebook-ads',
        destination: '/blog/facebook-ad-copywriting',
        permanent: true,
      },
      {
        source: '/10-steps-to-hiring-the-best-content-marketing-agency-in-2019',
        destination: '/blog/how-to-hire-a-copywriter',
        permanent: true,
      },
      {
        source: '/what-content-marketing-is-how-it-generates-inbound-sales',
        destination: '/blog/copywriter-vs-content-writer-for-sales',
        permanent: true,
      },
      {
        source: '/how-i-became-the-worlds-first-blogger-digital-nomad-pioneer',
        destination: '/blog/worlds-first-blogger-digital-nomad-pioneer',
        permanent: true,
      },
      // Consolidated best-DR listicle — merged into the to-hire post (Phase 4)
      // Consolidated 2026-11-23: posts Google crawled but would not index, folded into the stronger sibling
      {
        source: '/blog/direct-response-copywriting-ai',
        destination: '/blog/ai-copywriting',
        permanent: true,
      },
      {
        source: '/blog/copywriting-vs-content-writing',
        destination: '/blog/copywriter-vs-content-writer-for-sales',
        permanent: true,
      },
      {
        source: '/blog/copywriting-services',
        destination: '/blog/professional-copywriter-services',
        permanent: true,
      },
      {
        source: '/blog/direct-response-copywriter-for-hire',
        destination: '/services/direct-response-copywriter',
        permanent: true,
      },
      {
        source: '/blog/direct-response-copywriting-specialist',
        destination: '/services/direct-response-copywriter',
        permanent: true,
      },
      {
        source: '/blog/how-to-write-a-sales-letter',
        destination: '/blog/how-to-write-a-sales-page',
        permanent: true,
      },
      {
        source: '/blog/history-of-sales-letters',
        destination: '/blog/history-of-direct-response-advertising',
        permanent: true,
      },
      {
        source: '/blog/email-sequence-vs-sales-funnel',
        destination: '/blog/single-sales-page-vs-full-funnel',
        permanent: true,
      },
      {
        source: '/blog/geo-copywriting-guide',
        destination: '/blog/generative-engine-optimization-for-copywriters',
        permanent: true,
      },
      {
        // 2026-12-08: split "financial copywriter" with the vertical; hiring checks moved there.
        source: '/blog/financial-copywriters',
        destination: '/verticals/financial-copywriter',
        permanent: true,
      },
      {
        source: '/blog/ai-sales-page-generator',
        destination: '/blog/can-ai-write-sales-copy',
        permanent: true,
      },
      {
        source: '/services/facebook-ads-copywriter',
        destination: '/services/ad-copywriter',
        permanent: true,
      },
      {
        source: '/blog/state-of-direct-response-copywriting-2026',
        destination: '/blog/state-of-direct-response-copywriting-2027',
        permanent: true,
      },
      {
        source: '/blog/state-of-landing-pages-2026',
        destination: '/blog/state-of-landing-pages-2027',
        permanent: true,
      },
      {
        source: '/blog/state-of-email-marketing-2026',
        destination: '/blog/state-of-email-marketing-2027',
        permanent: true,
      },
      {
        source: '/blog/state-of-ai-copywriting-2026',
        destination: '/blog/state-of-ai-copywriting-2027',
        permanent: true,
      },
      {
        source: '/blog/state-of-vsl-marketing-2026',
        destination: '/blog/state-of-vsl-marketing-2027',
        permanent: true,
      },
      {
        source: '/blog/sales-funnel-vs-single-sales-page',
        destination: '/blog/single-sales-page-vs-full-funnel',
        permanent: true,
      },
      {
        source: '/blog/best-direct-response-copywriters-2026',
        destination: '/blog/best-direct-response-copywriter-to-hire',
        permanent: true,
      },
      // Wrong service slugs that circulated in old blog copy — keep external links alive
      {
        source: '/services/email-copywriting',
        destination: '/services/email-copywriter',
        permanent: true,
      },
      {
        source: '/services/email-sequence-copywriter',
        destination: '/services/email-copywriter',
        permanent: true,
      },
      {
        source: '/services/direct-response-copywriting',
        destination: '/services/direct-response-copywriter',
        permanent: true,
      },
      // Old blog posts and pages
      ...oldBlogSlugs.map((slug) => ({
        source: slug,
        destination: '/',
        permanent: true as const,
      })),
      // Legacy URLs with live external backlinks (per Bing Webmaster, 2026-10):
      // 3 of the site's 13 known inbound links pointed at these 404s.
      {
        source: '/Rob-Palmer',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/building-an-online-business',
        destination: '/about',
        permanent: true,
      },
    ]
  },
}

export default withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: "gofreelance",

  project: "robpalmer-site",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  tunnelRoute: "/monitoring",

  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    // Tree-shaking options for reducing bundle size
    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: true,
    },
  },
});
