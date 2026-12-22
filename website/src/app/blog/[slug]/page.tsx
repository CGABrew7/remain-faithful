import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { posts } from '../posts'
import AppStoreLink from '@/components/AppStoreLink'
import { RelatedPosts } from '@/components/RelatedPosts'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { JsonLd } from '@/components/JsonLd'
import { blogPostSchema } from '@/lib/structured-data'
import { donationsEnabled } from '@/lib/donations'

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

const blogTitles: Record<string, string> = {
  'biblical-accountability': 'What the Bible Says About Accountability',
  'why-accountability-fails': 'Why Accountability Fails (And How to Fix It)',
  'setting-up-your-first-group': 'How to Set Up Your First Accountability Group',
  'science-of-peer-accountability': 'The Science Behind Peer Accountability',
  'on-device-privacy-explained': 'On-Device AI: Why Your Content Never Leaves Your Phone',
  'covenant-model': 'The Covenant Model: More Than an Agreement',
  'mens-ministry-accountability': 'Modernizing Ministry Accountability for Churches',
}

const relatedMap: Record<string, string[]> = {
  'biblical-accountability': ['covenant-model', 'why-accountability-fails'],
  'why-accountability-fails': ['science-of-peer-accountability', 'covenant-model'],
  'setting-up-your-first-group': ['mens-ministry-accountability', 'why-accountability-fails'],
  'science-of-peer-accountability': ['why-accountability-fails', 'on-device-privacy-explained'],
  'on-device-privacy-explained': ['covenant-model', 'science-of-peer-accountability'],
  'covenant-model': ['why-accountability-fails', 'on-device-privacy-explained'],
  'mens-ministry-accountability': ['setting-up-your-first-group', 'covenant-model'],
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)
  if (!post) return {}
  const displayTitle = blogTitles[post.slug] || post.title
  return {
    // Root layout's title.template appends " | Remain Faithful".
    title: displayTitle,
    description: post.excerpt,
    alternates: { canonical: `https://www.remainfaithful.com/blog/${post.slug}` },
    openGraph: {
      title: `${displayTitle} | Remain Faithful`,
      description: post.excerpt,
      type: 'article',
      images: ['/opengraph-image'],
    },
  }
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const parts: React.ReactNode[] = []
  const linkRe = /\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g
  let last = 0
  let match: RegExpExecArray | null
  while ((match = linkRe.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    parts.push(
      <a
        key={`${keyPrefix}-${match.index}`}
        href={match[2]}
        target="_blank"
        rel="noopener noreferrer"
        className="text-wax underline decoration-wax/40 underline-offset-4 hover:decoration-wax"
      >
        {match[1]}
      </a>
    )
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

function renderBody(body: string, rich = false) {
  const lines = body.split('\n')
  const elements: React.ReactNode[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (rich && line.startsWith('> ')) {
      const quoteLines: string[] = []
      let cite: string | null = null
      while (i < lines.length && lines[i].startsWith('> ')) {
        const content = lines[i].slice(2)
        if (content.startsWith('-- ')) cite = content.slice(3)
        else quoteLines.push(content)
        i++
      }
      elements.push(
        <figure key={`q-${i}`} className="my-8 border-y border-hairline py-7">
          <blockquote className="font-serif text-xl leading-relaxed text-ink sm:text-[1.4rem]">
            {quoteLines.map((q, qi) => (
              <p key={qi} className={qi > 0 ? 'mt-3' : undefined}>{q}</p>
            ))}
          </blockquote>
          {cite && (
            <figcaption className="mt-3 text-base text-ink-faint">
              {renderInline(cite, `c-${i}`)}
            </figcaption>
          )}
        </figure>
      )
      continue
    }
    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} className="font-serif text-2xl font-semibold text-ink mt-10 mb-4">
          {line.slice(3)}
        </h2>
      )
    } else if (line.startsWith('**') && line.endsWith('**')) {
      elements.push(
        <p key={i} className="font-semibold text-ink mt-4 mb-2">
          {line.slice(2, -2)}
        </p>
      )
    } else if (line.startsWith('**') && line.includes('**')) {
      const boldEnd = line.indexOf('**', 2)
      const bold = line.slice(2, boldEnd)
      const rest = line.slice(boldEnd + 2)
      elements.push(
        <p key={i} className="text-ink-soft leading-relaxed mb-4">
          <strong className="text-ink">{bold}</strong>{rest}
        </p>
      )
    } else if (line.trim() !== '') {
      elements.push(
        <p key={i} className="text-ink-soft leading-relaxed mb-4">
          {line}
        </p>
      )
    }
    i++
  }
  return elements
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)
  if (!post) notFound()

  const relatedSlugs = relatedMap[post.slug] || []
  const relatedPosts = relatedSlugs
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => !!p)
    .map((p) => ({ title: blogTitles[p.slug] || p.title, slug: p.slug, description: p.excerpt, readTime: p.readTime }))

  return (
    <div className="pb-24 pt-28">
      <JsonLd data={blogPostSchema({ title: blogTitles[post.slug] || post.title, description: post.excerpt, slug: post.slug, datePublished: post.date, readTime: post.readTime })} />

      <div className="shell">
        <Breadcrumbs items={[
          { name: 'Blog', url: 'https://www.remainfaithful.com/blog' },
          { name: blogTitles[post.slug] || post.title, url: `https://www.remainfaithful.com/blog/${post.slug}` },
        ]} />
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-20">
          {/* Article */}
          <article>
            <p className="kicker mb-4">{post.category}</p>
            <h1 className="title mb-6 !text-[clamp(2.1rem,1.5rem+2.4vw,3.25rem)]">
              {post.title}
            </h1>

            <div className="flex items-center gap-4 text-base text-ink-soft mb-8 pb-8 border-b border-hairline">
              <span className="font-semibold text-ink">Jeff Brewer</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>

            <div className="max-w-[68ch] text-[1.13rem] leading-[1.7]">
              {renderBody(post.body, post.rich)}
            </div>

            <div className="night sky-page mt-14 rounded-[22px] p-8 sm:p-12">
              <h2 className="heading">Start with one person you trust</h2>
              <p className="mt-3 max-w-[48ch] leading-relaxed">
                Remain Faithful is free on iPhone with iOS 17 or later. On Android? Leave your email, and we will write when there is news.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <AppStoreLink />
                <Link href="/#android-updates" className="btn-ghost">Get Android updates</Link>
              </div>
            </div>

            {relatedPosts.length > 0 && <RelatedPosts posts={relatedPosts} />}
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="surface p-7">
              <h2 className="heading !text-[1.35rem]">More to read</h2>
              <ul className="mt-3">
                {posts.filter((p) => p.slug !== post.slug).slice(0, 3).map((p) => (
                  <li key={p.slug} className="border-t border-hairline first:border-t-0">
                    <Link href={`/blog/${p.slug}`} className="group block py-4">
                      <span className="block font-semibold leading-snug text-ink group-hover:underline group-hover:decoration-wax group-hover:underline-offset-4">{p.title}</span>
                      <span className="mt-1 block text-[0.95rem] text-ink-faint">{p.category}, {p.readTime}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {donationsEnabled() && (
              <div className="surface p-7">
                <h2 className="heading !text-[1.35rem]">Keep it free</h2>
                <p className="mb-5 mt-3 leading-relaxed">
                  Gifts from people like you keep Remain Faithful free for everyone.
                </p>
                <Link href="/give" className="btn-ghost w-full">Give a gift</Link>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}
