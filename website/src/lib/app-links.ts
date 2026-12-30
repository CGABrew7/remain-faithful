export const ANDROID_PACKAGE = 'com.remainfaithful.app'
export const APPLE_APP_ID = 'JM3RX5M7J9.com.remainfaithful.app'
export const PLAY_STORE_URL =
  process.env.NEXT_PUBLIC_PLAY_STORE_URL ||
  'https://play.google.com/store/apps/details?id=com.remainfaithful.app'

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
