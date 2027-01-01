export const ANDROID_PACKAGE = 'com.remainfaithful.app'
export const APPLE_APP_ID = 'JM3RX5M7J9.com.remainfaithful.app'

/** Play listing URL. Empty until NEXT_PUBLIC_PLAY_STORE_URL is set. */
export function playStoreUrl(raw = process.env.NEXT_PUBLIC_PLAY_STORE_URL || ''): string {
  return raw.trim()
}

export const PLAY_STORE_URL = playStoreUrl()

/** Off until testers set NEXT_PUBLIC_ANDROID_OPEN_APP=true. The public cannot install the app yet. */
export function androidOpenAppEnabled(raw = process.env.NEXT_PUBLIC_ANDROID_OPEN_APP || ''): boolean {
  return raw.trim() === 'true'
}

export function androidFingerprints(raw = process.env.ANDROID_APP_LINK_SHA256 || ''): string[] {
  return raw
    .split(',')
    .map((item) => item.trim().toUpperCase())
    .filter((item) => /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(item))
}

export function assetLinksBody(raw?: string) {
  const fingerprints = androidFingerprints(raw)
  if (fingerprints.length === 0) return []
  return [
    {
      relation: ['delegate_permission/common.handle_all_urls'],
      target: {
        namespace: 'android_app',
        package_name: ANDROID_PACKAGE,
        sha256_cert_fingerprints: fingerprints,
      },
    },
  ]
}

export function appleAppSiteAssociation() {
  return {
    applinks: {
      apps: [],
      details: [
        {
          appID: APPLE_APP_ID,
          paths: ['/invite*', '/accept-invite*', '/join', '/join/*'],
        },
      ],
    },
  }
}

/** Custom-scheme link that opens the installed Android app before verified App Links. */
export function androidAppHref(input: { token?: string; type?: string; groupId?: string }): string {
  const params = new URLSearchParams()
  if (input.token) params.set('token', input.token)
  if (input.type) params.set('type', input.type)
  if (input.groupId) params.set('group', input.groupId)
  const query = params.toString()
  return query ? `remainfaithful://invite?${query}` : 'remainfaithful://invite'
}
