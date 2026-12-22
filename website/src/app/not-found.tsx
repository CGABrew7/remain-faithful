import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80vh] flex-col items-start justify-center py-28">
      <h1 className="title">We could not find that page</h1>
      <p className="lede mt-6 max-w-[44ch]">
        The link may be old, or the address may have a typo. The home page is a good place to pick up the trail.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn-wax">Go to the home page</Link>
        <Link href="/app-guide" className="btn-ghost">Read the app guide</Link>
      </div>
    </section>
  )
}
