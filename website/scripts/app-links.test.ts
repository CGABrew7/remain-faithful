import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  androidAppHref,
  androidOpenAppEnabled,
  androidFingerprints,
  appleAppSiteAssociation,
  assetLinksBody,
  playStoreUrl,
} from '../src/lib/app-links.ts'

describe('app links', () => {
  it('serves no Android fingerprints until config supplies them', () => {
    assert.deepEqual(assetLinksBody(''), [])
    assert.deepEqual(androidFingerprints('not-a-fingerprint'), [])
  })

  it('accepts a colon SHA-256 fingerprint from config', () => {
    const print = 'AA:'.repeat(31) + 'AA'
    const body = assetLinksBody(print)
    assert.equal(body[0].target.package_name, 'com.remainfaithful.app')
    assert.deepEqual(body[0].target.sha256_cert_fingerprints, [print])
  })

  it('claims the same invite paths for iOS', () => {
    const paths = appleAppSiteAssociation().applinks.details[0].paths
    assert.ok(paths.includes('/invite*'))
    assert.ok(paths.includes('/accept-invite*'))
    assert.ok(paths.includes('/join/*'))
  })

  it('hides the Play listing until NEXT_PUBLIC_PLAY_STORE_URL is set', () => {
    assert.equal(playStoreUrl(''), '')
    assert.equal(playStoreUrl('  '), '')
    assert.equal(
      playStoreUrl('https://play.google.com/store/apps/details?id=com.remainfaithful.app'),
      'https://play.google.com/store/apps/details?id=com.remainfaithful.app',
    )
  })

  it('hides the Android open link until NEXT_PUBLIC_ANDROID_OPEN_APP is true', () => {
    assert.equal(androidOpenAppEnabled(''), false)
    assert.equal(androidOpenAppEnabled('false'), false)
    assert.equal(androidOpenAppEnabled('true'), true)
  })

  it('builds a custom-scheme link that opens the installed Android app', () => {
    assert.equal(
      androidAppHref({ token: 'abc123', type: 'partner' }),
      'remainfaithful://invite?token=abc123&type=partner',
    )
    assert.equal(androidAppHref({ groupId: '12' }), 'remainfaithful://invite?group=12')
  })
})
