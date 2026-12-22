import type { Metadata } from 'next'
import Link from 'next/link'
import { posts } from './posts'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Accountability Guides & Resources | Blog',
  description: 'Practical guides, theological reflections, and research on accountability, purity, and the technology behind Remain Faithful.',
  alternates: { canonical: 'https://www.remainfaithful.com/blog' },
}

export default function BlogPage() {
  const [lead, ...rest] = posts
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: 'Blog', url: 'https://www.remainfaithful.com/blog' }]}
        title="Thoughts on walking together"
        lede="Practical guides, scripture, and research for people who want to face the struggle side by side."
      />
      <section className="section !pt-16">
        <div className="shell">
          <Link href={`/blog/${lead.slug}`} className="surface surface-link !p-7 sm:!p-12">
            <span className="kicker">{lead.category}</span>
            <h2 className="title mt-3 max-w-[22ch] !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">{lead.title}</h2>
            <span className="mt-5 max-w-[62ch] text-lg leading-relaxed">{lead.excerpt}</span>
            <span className="mt-6 text-ink-faint">{lead.readTime}</span>
          </Link>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {rest.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="surface surface-link h-full !p-7 sm:!p-9">
                  <span className="kicker">{post.category}</span>
                  <h2 className="heading mt-2">{post.title}</h2>
                  <span className="mt-4 leading-relaxed">{post.excerpt}</span>
                  <span className="mt-auto pt-6 text-ink-faint">{post.readTime}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
