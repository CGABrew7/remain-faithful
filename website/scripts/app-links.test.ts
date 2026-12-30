import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { androidFingerprints, appleAppSiteAssociation, assetLinksBody } from '../src/lib/app-links.ts'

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
})
