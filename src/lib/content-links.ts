/**
 * Maps blog categories and tags to related service and vertical pages.
 * Used to add contextual internal links on blog posts without modifying frontmatter.
 */

const categoryToServices: Record<string, string[]> = {
  'Direct Response Formats': [
    'vsl-copywriter',
    'sales-page-copywriter',
    'sales-letter-copywriter',
  ],
  'Copywriting Craft': [
    'sales-page-copywriter',
    'vsl-copywriter',
  ],
  'Copywriting Strategy': [
    'sales-funnel-copywriter',
    'sales-page-copywriter',
  ],
  'AI & Technology': [
    'ai-copywriting-consultant',
    'ai-marketing-consultant',
  ],
  'AI Copywriting': [
    'ai-copywriting-consultant',
    'sales-funnel-copywriter',
  ],
  'Tools & AI': [
    'ai-copywriting-consultant',
    'ai-marketing-consultant',
  ],
  'Industry Guides': [
    'vsl-copywriter',
    'sales-funnel-copywriter',
  ],
  'Hiring & Strategy': [
    'sales-page-copywriter',
    'email-copywriter',
  ],
  'Industry Trends': [
    'ai-copywriting-consultant',
    'sales-funnel-copywriter',
  ],
  'Case Studies': [
    'vsl-copywriter',
    'sales-funnel-copywriter',
  ],
  'Career Insights': [
    'sales-page-copywriter',
  ],
  'Copywriting Tools': [
    'ai-copywriting-consultant',
  ],
  'Copywriting Fundamentals': [
    'sales-page-copywriter',
    'vsl-copywriter',
  ],
  'Copywriting History': [
    'sales-letter-copywriter',
  ],
  'Copywriting Legends': [
    'sales-letter-copywriter',
    'sales-page-copywriter',
  ],
}

const categoryToVerticals: Record<string, string[]> = {
  'Hiring & Strategy': [
    'corporate-copywriter',
  ],
  'Direct Response Formats': [
    'health-supplement-copywriter',
    'clickbank-copywriter',
  ],
  'Industry Guides': [
    'corporate-copywriter',
    'health-supplement-copywriter',
    'financial-copywriter',
    'ecommerce-dtc-copywriter',
    'clickbank-copywriter',
    'saas-copywriter',
  ],
  'AI & Technology': [
    'saas-copywriter',
  ],
  'Case Studies': [
    'clickbank-copywriter',
    'health-supplement-copywriter',
  ],
  'Industry Trends': [
    'ecommerce-dtc-copywriter',
    'saas-copywriter',
  ],
}

const tagToService: Record<string, string> = {
  vsl: 'vsl-copywriter',
  'sales page': 'sales-page-copywriter',
  'sales letter': 'sales-letter-copywriter',
  email: 'email-copywriter',
  'email marketing': 'email-copywriter',
  'email copywriting': 'email-copywriter',
  'ad copy': 'ad-copywriter',
  ads: 'ad-copywriter',
  'facebook ads': 'ad-copywriter',
  'meta ads': 'ad-copywriter',
  'landing page': 'landing-page-copywriter',
  'landing page optimization': 'landing-page-copywriter',
  'sales funnel': 'sales-funnel-copywriter',
  funnel: 'sales-funnel-copywriter',
  upsell: 'upsell-downsell-copywriter',
  downsell: 'upsell-downsell-copywriter',
  'upsell sequence': 'upsell-downsell-copywriter',
  'average order value': 'upsell-downsell-copywriter',
  'lead generation': 'landing-page-copywriter',
  ai: 'ai-copywriting-consultant',
  'ai copywriting': 'ai-copywriting-consultant',
  'ai copywriting tools': 'ai-copywriting-consultant',
  chatgpt: 'ai-copywriting-consultant',
  'direct mail': 'sales-letter-copywriter',
  'direct response': 'direct-response-copywriter',
  'hire copywriter': 'direct-response-copywriter',
  'direct response copywriter': 'direct-response-copywriter',
  advertorial: 'ad-copywriter',
  'advertorial copywriter': 'ad-copywriter',
  'native advertising': 'ad-copywriter',
  'conversion rate optimization': 'conversion-rate-optimization',
  'ai marketing': 'ai-marketing-consultant',

  // 18.I tag mappings — added for the high-intent commercial post sweep.
  // Strategy: route "best/top/pricing/services" buyer-intent tags toward
  // sales-funnel-copywriter (most comprehensive engagement, highest ticket)
  // to add variety on top of category-level defaults that already map to
  // sales-page + email.
  'best direct response copywriters': 'sales-funnel-copywriter',
  'top copywriters 2026': 'sales-funnel-copywriter',
  'copywriting services': 'sales-funnel-copywriter',
  'professional copywriter services': 'sales-funnel-copywriter',
  'copywriter for hire': 'sales-page-copywriter',
  'hiring a copywriter': 'sales-page-copywriter',
  'hiring copywriter': 'sales-page-copywriter',
  'copywriter pricing': 'sales-funnel-copywriter',
  'copywriting pricing': 'sales-funnel-copywriter',
  'copywriter cost': 'sales-funnel-copywriter',
  'copywriter fees': 'sales-funnel-copywriter',
  'copywriter rates 2026': 'sales-funnel-copywriter',
  'copywriting investment': 'sales-funnel-copywriter',
  'direct response rates': 'sales-funnel-copywriter',
  'freelance copywriter rates': 'sales-funnel-copywriter',
  'freelance copywriter fees': 'sales-funnel-copywriter',
  'freelance copywriting': 'sales-page-copywriter',
  'vsl pricing': 'vsl-copywriter',
  'in-house copywriter': 'email-copywriter',
  'is copywriting dead': 'ai-copywriting-consultant',
  'ai vs copywriters': 'ai-copywriting-consultant',
  'conversion copywriting': 'sales-page-copywriter',
  'direct response copywriting': 'direct-response-copywriter',
  'copywriter vs content writer': 'sales-page-copywriter',
  'copywriting roi': 'sales-page-copywriter',

  // Creative-strategist cluster → the creative-strategist money page (2026-10
  // repositioning). Tags are processed before categories, so these always
  // survive the 3-slot cap.
  'creative strategist': 'creative-strategist',
  'what is a creative strategist': 'creative-strategist',
  'hire a creative strategist': 'creative-strategist',
  'creative strategist for hire': 'creative-strategist',
  'creative strategist services': 'creative-strategist',
  'how to hire a creative strategist': 'creative-strategist',
  'freelance creative strategist': 'creative-strategist',
  'creative strategist retainer': 'creative-strategist',
  'creative strategist salary': 'creative-strategist',
  'creative strategist rates': 'creative-strategist',
  'creative strategist cost': 'creative-strategist',
  'performance creative': 'ad-copywriter',

  // 2026-11 decision-stage content programme (docs/content/2026-11-content-plan.md).
  'best vsl copywriters': 'vsl-copywriter',
  'vsl copywriter for hire': 'vsl-copywriter',
  'vsl copywriter': 'vsl-copywriter',
  'video sales letter': 'vsl-copywriter',
  'vsl vs tsl': 'vsl-copywriter',
  tsl: 'sales-page-copywriter',
  'text sales letter': 'sales-page-copywriter',
  'vsl cost': 'vsl-copywriter',
  'how much does a vsl cost': 'vsl-copywriter',
  'vsl copywriter cost': 'vsl-copywriter',
  'vsl script price': 'vsl-copywriter',
  'is a copywriting agency worth it': 'creative-team',
  'copywriting agency': 'creative-team',
  'copywriting agency vs freelance': 'creative-team',
  'creative team': 'creative-team',
  'best supplement copywriters': 'vsl-copywriter',
  'supplement copywriter for hire': 'vsl-copywriter',
  'supplement copywriter': 'vsl-copywriter',
  'health copywriter': 'vsl-copywriter',
  'best sales letter copywriters': 'sales-letter-copywriter',
  'direct mail copywriter for hire': 'sales-letter-copywriter',
  'long form copywriter': 'sales-letter-copywriter',
  'best ecommerce copywriters': 'creative-strategist',
  'dtc copywriter for hire': 'creative-strategist',
  'shopify copywriter': 'creative-strategist',
  'best email copywriters': 'email-copywriter',
  'best claude code skills for copywriting': 'ai-marketing-consultant',
  'best copywriting skill for claude': 'ai-marketing-consultant',
  'claude copywriting skill': 'ai-marketing-consultant',
  'hire a vsl copywriter': 'vsl-copywriter',
  'hire vsl copywriter': 'vsl-copywriter',
  'vsl copywriter near me': 'vsl-copywriter',
  'vsl script writer': 'vsl-copywriter',
  'creative strategist vs media buyer': 'creative-strategist',
  'claude code for ecommerce brands': 'ai-marketing-consultant',
  'claude code vs chatgpt': 'ai-marketing-consultant',
  'claude code angle finder': 'creative-strategist',
  'angle finder skill': 'creative-strategist',
  'ad angles': 'creative-strategist',
  'how to find ad angles': 'creative-strategist',
  'claude code static ad skill': 'creative-strategist',
  'static ads skill claude': 'creative-strategist',
  'static ad concepts': 'creative-strategist',
  'meta static ads': 'creative-strategist',
  'claude code funnel teardown': 'conversion-rate-optimization',
  'funnel teardown': 'conversion-rate-optimization',
  'competitor funnel analysis': 'conversion-rate-optimization',
  'sales funnel audit': 'conversion-rate-optimization',
  'claude vs chatgpt for copywriting': 'ai-marketing-consultant',
  'best ai for copywriting': 'ai-marketing-consultant',
  'claude code ecommerce': 'ai-marketing-consultant',
  'claude skills for marketers': 'ai-marketing-consultant',
  'ai creative team': 'creative-team',
  'google ads management': 'google-ads-management',
  'google ads copywriting': 'google-ads-management',
  'google ads audit': 'google-ads-management',
  'google ads forensics': 'google-ads-management',
  'ppc copywriting': 'google-ads-management',
  'ai copy google ads': 'google-ads-management',

  'email copywriter for hire': 'email-copywriter',
}

const tagToVertical: Record<string, string> = {
  // Corporate / in-house buyers.
  'b2b copywriting': 'corporate-copywriter',
  'b2b marketing': 'corporate-copywriter',
  'in-house copywriter': 'corporate-copywriter',
  'marketing team': 'corporate-copywriter',
  // Creative-strategist cluster targets DTC brands — surface that vertical.
  'performance creative': 'ecommerce-dtc-copywriter',
  health: 'health-supplement-copywriter',
  supplement: 'health-supplement-copywriter',
  supplements: 'health-supplement-copywriter',
  nutraceutical: 'health-supplement-copywriter',
  'supplement copywriting': 'health-supplement-copywriter',
  finance: 'financial-copywriter',
  financial: 'financial-copywriter',
  'financial copywriting': 'financial-copywriter',
  'financial copywriters': 'financial-copywriter',
  'best financial copywriters': 'financial-copywriter',
  'financial copywriter for hire': 'financial-copywriter',
  ecommerce: 'ecommerce-dtc-copywriter',
  'e-commerce': 'ecommerce-dtc-copywriter',
  dtc: 'ecommerce-dtc-copywriter',
  'ecommerce copywriting': 'ecommerce-dtc-copywriter',
  'dtc copywriting': 'ecommerce-dtc-copywriter',
  'product descriptions': 'ecommerce-dtc-copywriter',
  clickbank: 'clickbank-copywriter',
  saas: 'saas-copywriter',
  'saas copywriting': 'saas-copywriter',
  'free trial conversion': 'saas-copywriter',
  'info product': 'info-product-copywriter',
  course: 'info-product-copywriter',
}

const serviceTitles: Record<string, string> = {
  'creative-strategist': 'Creative Strategist',
  'creative-team': 'Full Creative Team',
  'vsl-copywriter': 'VSL Copywriter',
  'sales-page-copywriter': 'Sales Page Copywriter',
  'sales-letter-copywriter': 'Sales Letter Copywriter',
  'email-copywriter': 'Email Copywriter',
  'ad-copywriter': 'Ad Copywriter',
  'landing-page-copywriter': 'Landing Page Copywriter',
  'sales-funnel-copywriter': 'Sales Funnel Copywriter',
  'upsell-downsell-copywriter': 'Upsell & Downsell Copywriter',
  'ai-copywriting-consultant': 'AI Copywriting Consultant',
  'ai-marketing-consultant': 'AI Marketing Consultant',
  'conversion-rate-optimization': 'Conversion Rate Optimization',
  'direct-response-copywriter': 'Direct Response Copywriter',
  'google-ads-management': 'Google Ads Copywriting',
  'executive-speechwriter': 'Executive Speechwriter',
}

const verticalTitles: Record<string, string> = {
  'health-supplement-copywriter': 'Health & Supplements',
  'financial-copywriter': 'Financial Services',
  'ecommerce-dtc-copywriter': 'E-Commerce & DTC',
  'clickbank-copywriter': 'ClickBank',
  'saas-copywriter': 'SaaS',
  'info-product-copywriter': 'Info Products',
  'corporate-copywriter': 'Corporate & B2B',
}

export function getRelatedPages(
  category: string,
  tags: string[]
): {
  services: { title: string; slug: string }[]
  verticals: { title: string; slug: string }[]
} {
  const serviceSlugs = new Set<string>()
  const verticalSlugs = new Set<string>()

  // Tag mappings first — tags are more specific than the category defaults,
  // and the 3-slot cap below must never squeeze out a tag-matched service
  // (e.g. the `direct response` tag's link to the money page).
  for (const tag of tags) {
    const normalizedTag = tag.toLowerCase()
    if (tagToService[normalizedTag]) {
      serviceSlugs.add(tagToService[normalizedTag])
    }
    if (tagToVertical[normalizedTag]) {
      verticalSlugs.add(tagToVertical[normalizedTag])
    }
  }

  // Then fill remaining slots from the category mapping
  const catServices = categoryToServices[category]
  if (catServices) {
    catServices.forEach((s) => serviceSlugs.add(s))
  }
  const catVerticals = categoryToVerticals[category]
  if (catVerticals) {
    catVerticals.forEach((v) => verticalSlugs.add(v))
  }

  // Limit to 3 of each
  const services = [...serviceSlugs].slice(0, 3).map((slug) => ({
    title: serviceTitles[slug] || slug,
    slug,
  }))

  const verticals = [...verticalSlugs].slice(0, 3).map((slug) => ({
    title: verticalTitles[slug] || slug,
    slug,
  }))

  return { services, verticals }
}
