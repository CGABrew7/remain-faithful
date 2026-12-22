import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const alt = 'Remain faithful, together. Free accountability on iPhone, with the people you trust.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/jpeg'
export const dynamic = 'force-static'

/** Keeps the long-standing /opengraph-image address while serving a finished image. */
export default async function Image() {
  const file = await readFile(join(process.cwd(), 'src/app/social-card.jpg'))
  return new Response(new Uint8Array(file), { headers: { 'Content-Type': contentType } })
}
