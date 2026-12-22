import Link from 'next/link'
import { JsonLd } from './JsonLd'
import { breadcrumbSchema } from '@/lib/structured-data'

interface BreadcrumbItem {
  name: string
  url: string
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const allItems = [{ name: 'Home', url: 'https://www.remainfaithful.com' }, ...items]

  return (
    <>
      <JsonLd data={breadcrumbSchema(allItems)} />
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center text-[0.95rem] text-ink-faint">
        {allItems.map((item, i) => (
          <span key={item.url}>
            {i > 0 && <span className="mx-2 opacity-60" aria-hidden="true">/</span>}
            {i === allItems.length - 1 ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <Link href={item.url} className="inline-flex min-h-10 items-center transition-colors duration-200 hover:text-ink">
                {item.name}
              </Link>
            )}
          </span>
        ))}
      </nav>
    </>
  )
}
