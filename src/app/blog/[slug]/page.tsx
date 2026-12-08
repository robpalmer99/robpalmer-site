import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import { Hero } from '@/components/blocks/Hero'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { CTABanner } from '@/components/blocks/CTABanner'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Badge } from '@/components/ui/Badge'
import { JsonLd } from '@/components/seo/JsonLd'
import { DefinitionBox } from '@/components/mdx/DefinitionBox'
import { KeyTakeaways } from '@/components/mdx/KeyTakeaways'
import { FAQSection, FAQItem } from '@/components/mdx/FAQ'
import { ComparisonTable } from '@/components/mdx/ComparisonTable'
import { ExpertQuote } from '@/components/mdx/ExpertQuote'
import Link from 'next/link'
import { BlogPostCard } from '@/components/blocks/BlogPostCard'
import { getBlogPostContent, getAllBlogSlugs, getRelatedPosts } from '@/lib/mdx'
import { formatDate } from '@/lib/utils'
import { isoDateTime } from '@/lib/page-dates'
import { SITE_URL } from '@/lib/constants'
import { getRelatedPages } from '@/lib/content-links'
import { getPublicImageSize } from '@/lib/image-dims'
import { ShareButtons } from '@/components/ui/ShareButtons'

// Markdown links to other sites open in a new tab, per the site convention
// for external links. Internal and anchor links render unchanged.
function MdxLink({ href = '', children, ...rest }: React.ComponentProps<'a'>) {
  const isExternal = /^https?:\/\//.test(href) && !href.startsWith(SITE_URL)
  if (!isExternal) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <a href={href} {...rest} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const mdxComponents = {
  a: MdxLink,
  DefinitionBox,
  KeyTakeaways,
  FAQSection,
  FAQItem,
  ComparisonTable,
  ExpertQuote,
}

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostContent(slug)
  if (!post) return {}

  return {
    title: post.meta.metaTitle || post.meta.title,
    description: post.meta.metaDescription || post.meta.description,
    alternates: {
      canonical: `${SITE_URL}/blog/${slug}`,
    },
    openGraph: {
      title: post.meta.metaTitle || post.meta.title,
      description: post.meta.metaDescription || post.meta.description,
      type: 'article',
      url: `${SITE_URL}/blog/${slug}`,
      publishedTime: post.meta.date,
      ...(post.meta.updated && { modifiedTime: post.meta.updated }),
      authors: ['Rob Palmer'],
      tags: post.meta.tags,
      ...(post.meta.heroImage && {
        images: [{ url: `${SITE_URL}${post.meta.heroImage}`, width: 1200, height: 630 }],
      }),
    },
    twitter: {
      card: 'summary_large_image',
      title: post.meta.title,
      description: post.meta.description,
      ...(post.meta.heroImage && {
        images: [`${SITE_URL}${post.meta.heroImage}`],
      }),
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getBlogPostContent(slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = getRelatedPosts(slug)
  const relatedPages = getRelatedPages(post.meta.category, post.meta.tags)
  // Real dimensions so the browser reserves the right box — heroes are a mix
  // of 1200x675, 1200x800, and odd sizes, and a wrong ratio on a priority
  // above-fold image is a guaranteed layout shift
  const heroDims = post.meta.heroImage
    ? await getPublicImageSize(post.meta.heroImage)
    : null

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.meta.title,
    description: post.meta.description,
    datePublished: isoDateTime(post.meta.date),
    // Only claim a modification date when the post has genuinely been updated —
    // emitting datePublished as dateModified tells Google nothing ever changes.
    ...(post.meta.updated && { dateModified: isoDateTime(post.meta.updated) }),
    author: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Rob Palmer',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Rob Palmer Copywriting',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo-rob-palmer.png`,
      },
    },
    ...(post.meta.heroImage && {
      image: {
        '@type': 'ImageObject',
        url: `${SITE_URL}${post.meta.heroImage}`,
      },
    }),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${slug}`,
    },
  }

  const faqSchema = post.meta.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.meta.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      }
    : null

  return (
    <>
      <JsonLd data={articleSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      <Hero variant="minimal" headline={post.meta.title} />
      <Breadcrumbs
        items={[
          { label: 'Blog', href: '/blog' },
          { label: post.meta.title },
        ]}
      />

      <Section>
        <Container>
          <article className="max-w-3xl mx-auto">
            {/* Hero Image */}
            {post.meta.heroImage && (
              <div className="mb-8 -mx-4 sm:mx-0">
                <Image
                  src={post.meta.heroImage}
                  alt={post.meta.heroAlt || post.meta.title}
                  width={heroDims?.width ?? 1200}
                  height={heroDims?.height ?? 675}
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="w-full h-auto rounded-xl object-cover"
                  priority
                  fetchPriority="high"
                />
              </div>
            )}

            {/* Post Meta */}
            <div className="flex flex-wrap items-center gap-3 mb-8 pb-8 border-b border-paper-200">
              <Badge variant="gold">{post.meta.category}</Badge>
              <span className="text-sm text-paper-600 font-heading">
                {post.meta.readingTime}
              </span>
              <span className="text-sm text-paper-600 font-heading">•</span>
              <time dateTime={post.meta.date} className="text-sm text-paper-600 font-heading">
                {formatDate(post.meta.date)}
              </time>
              <span className="text-sm text-paper-600 font-heading">•</span>
              <ShareButtons url={`${SITE_URL}/blog/${slug}`} title={post.meta.title} />
            </div>

            {/* Post Content */}
            <div className="prose prose-lg max-w-none font-body">
              <MDXRemote
                source={post.content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [
                      rehypeSlug,
                      [
                        rehypeAutolinkHeadings,
                        {
                          behavior: 'wrap',
                          test(node: { children?: { tagName?: string; children?: unknown[] }[] }) {
                            // Skip headings that already contain <a> tags to avoid
                            // nested anchors (invalid HTML → hydration mismatch)
                            function hasLink(n: unknown): boolean {
                              const el = n as { tagName?: string; children?: unknown[] }
                              if (el.tagName === 'a') return true
                              return el.children?.some(hasLink) ?? false
                            }
                            return !node.children?.some(hasLink)
                          },
                        },
                      ],
                    ],
                  },
                }}
              />
              {/* FAQ schema is built from frontmatter. When the post body has no
                  FAQSection of its own, show the same questions here so the
                  markup always matches what the reader can see. */}
              {post.meta.faqs?.length && !post.content.includes('<FAQSection') ? (
                <FAQSection>
                  {post.meta.faqs.map((faq) => (
                    <FAQItem key={faq.question} question={faq.question}>
                      {faq.answer}
                    </FAQItem>
                  ))}
                </FAQSection>
              ) : null}
            </div>

            {/* Share Banner */}
            <ShareButtons url={`${SITE_URL}/blog/${slug}`} title={post.meta.title} variant="banner" />

            {/* Author Bio */}
            <div className="mt-12 pt-8 border-t border-paper-200">
              <div className="flex items-start gap-4">
                <Image
                  src="/images/headshots/rob-palmer-clean.png"
                  alt="Rob Palmer"
                  width={64}
                  height={64}
                  sizes="64px"
                  className="w-16 h-16 rounded-full object-cover shrink-0"
                />
                <div>
                  <h3 className="font-heading font-bold text-ink-950">
                    Rob Palmer
                  </h3>
                  <p className="text-sm text-ink-700 font-body mt-1">
                    I am a veteran direct-response copywriter with 40+ years of experience and $523M+ in tracked results. My clients include Apple, IBM, Microsoft, and Citibank. I specialize in VSLs, sales funnels, and email sequences for ClickBank and DTC brands &mdash; leveraging Claude Code with my custom copywriting skills and a 1,239-file Obsidian copywriting brain to amplify battle-tested direct-response principles.
                  </p>
                </div>
              </div>
            </div>

            {/* Related Articles */}
            {relatedPosts.length > 0 && (
              <div className="mt-12 pt-8 border-t border-paper-200">
                <h3 className="font-heading text-lg font-bold text-ink-950 mb-6">
                  Related Articles
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {relatedPosts.map((related) => (
                    <BlogPostCard
                      key={related.slug}
                      title={related.title}
                      slug={related.slug}
                      excerpt={related.description}
                      date={related.date}
                      category={related.category}
                      readingTime={related.readingTime}
                      heroImage={related.heroImage}
                      heroAlt={related.heroAlt}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Related Services & Verticals */}
            {(relatedPages.services.length > 0 ||
              relatedPages.verticals.length > 0) && (
              <div className="mt-12 pt-8 border-t border-paper-200">
                {relatedPages.services.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-heading text-sm font-bold text-ink-700 uppercase tracking-wider mb-3">
                      Explore Related Services
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {relatedPages.services.map((svc) => (
                        <Link
                          key={svc.slug}
                          href={`/services/${svc.slug}`}
                          className="inline-block rounded-full border border-paper-200 bg-paper-50 px-4 py-1.5 text-sm font-body font-medium text-ink-800 transition-colors hover:border-gold-200 hover:bg-gold-50 hover:text-gold-600"
                        >
                          {svc.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
                {relatedPages.verticals.length > 0 && (
                  <div>
                    <h3 className="font-heading text-sm font-bold text-ink-700 uppercase tracking-wider mb-3">
                      Industry Expertise
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {relatedPages.verticals.map((vert) => (
                        <Link
                          key={vert.slug}
                          href={`/verticals/${vert.slug}`}
                          className="inline-block rounded-full border border-paper-200 bg-paper-50 px-4 py-1.5 text-sm font-body font-medium text-ink-800 transition-colors hover:border-gold-200 hover:bg-gold-50 hover:text-gold-600"
                        >
                          {vert.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </article>
        </Container>
      </Section>

      <CTABanner
        headline="Need copy that converts?"
        subtext="Book a free strategy call to discuss your project."
      />
    </>
  )
}
