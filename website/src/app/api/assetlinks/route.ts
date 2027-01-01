import { assetLinksBody } from '@/lib/app-links'

export const dynamic = 'force-dynamic'

export function GET() {
  return Response.json(assetLinksBody(), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=300',
    },
  })
}
