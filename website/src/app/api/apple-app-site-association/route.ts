import { appleAppSiteAssociation } from '@/lib/app-links'

export function GET() {
  return Response.json(appleAppSiteAssociation(), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=300',
    },
  })
}
